import { Component, computed, inject, Input, signal, Signal, WritableSignal } from '@angular/core';
import { Config } from '../../services/config';
import { DatasetContext } from '../../models/dataset-context';
import { HttpClient } from '@angular/common/http';
import { CheckResult } from '../../models/issue-definition';
import { AvatarModule } from 'primeng/avatar';
import { AccordionModule } from 'primeng/accordion';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DividerModule } from 'primeng/divider';
import { ProgressBarModule } from 'primeng/progressbar';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { SpeedDialModule } from 'primeng/speeddial';
import { CheckItem } from '../check-item/check-item';
import { loadChecks, runChecks } from './script-runner';
import { MenuItem, MessageService } from 'primeng/api';

@Component({
  selector: 'app-checks',
  imports: [
    AvatarModule,
    CardModule,
    AccordionModule,
    DividerModule,
    ButtonModule,
    ProgressSpinnerModule,
    ProgressBarModule,
    SpeedDialModule,
    CheckItem
  ],

  templateUrl: './checks.html',
  styleUrl: './checks.scss',
})
export class Checks {
  private readonly http = inject(HttpClient);
  private readonly config = inject(Config);
  private readonly issues = this.config.issues;
  public items: MenuItem[] | null = null;

  public checkResults = computed(
    () => {
      var result = [];
      const context = this.datasetContext();
      var checkResults = context ? runChecks(context) : null;
      for (let issue of this.issues() ?? []) {
        const checkResult: CheckResult | null = checkResults?.get(issue.script) ?? null;
        result.push(
          {
            id: issue.id,
            definition: issue,
            result: checkResult

          }
        )
      }
      return result;

    }
  );

  // A check without a result does not block: it is listed to be checked by hand.
  public isAllChecksPassed() {
    return !this.checkResults().some((issue) => issue.result && this.isProblem(issue.result));
  }

  private isProblem(result: CheckResult) {
    return result.result === false || (result.result !== true && !!result.warning);
  }

  private isNoResult(result: CheckResult) {
    return result.result == null && !result.warning;
  }

  public isAllChecksDone(){
    var doneChecks = 0;
    var numScripts = 0;
    for (let issue of this.checkResults()) {
      if (issue.definition?.script && issue.definition?.script !== "") {
        numScripts ++;
      }
      if (issue.result !== null) {
        doneChecks ++;
      }
    }
    if (numScripts === doneChecks) {
      return true;
    }
    return false;
  }

  public isIssueDisplayed(issue: any, condition: string) {
    if (!condition || condition.toLowerCase() === "never") {
      return false;
    }
    if (condition.toLowerCase() === "always" || condition.toLowerCase() === "a") {
      return true;
    }

    let checkResult = issue.result;
    if (!checkResult) {
      return false
    }

    if (condition.toLowerCase() === "checked") {
        return true;
      
    }


    if (condition.toLowerCase() === "success" || condition.toLowerCase() === "s" || condition.toLowerCase() === "on_success") {
      if (checkResult.result === true) {
        return true;
      }
    }
    if (condition.toLowerCase() === "fail" || condition.toLowerCase() === "f" || condition.toLowerCase() === "on_fail") {
      if (checkResult.result === false) {
        return true;
      }
    }
    if (condition.toLowerCase() === "fail_or_warning" || condition.toLowerCase() === "fw" || condition.toLowerCase() === "on_fail_or_warning") {
      if (checkResult.result === false || checkResult.warning !== null ) {
        return true;
      }
    }

    if (condition.toLowerCase() === "no_result") {
      return this.isNoResult(checkResult);
    }

    if (condition.toLowerCase() === "not_succeeded" ) {
      if (checkResult.result !== true ) {
        return true;
      }
    }
    return false;

  }

  public capitalizeFirst(s: string) {
      return s.charAt(0).toUpperCase() + s.substring(1);
  }

  public getCategories(issues: any[], issueDisplayCondition: string) {
    var result: string[] = [];
    for (let issue of issues) {
      var condition = issueDisplayCondition;
      if (condition == "display_in_tips") {
        condition = issue.definition?.display_in_tips;
      }
      if (!this.isIssueDisplayed(issue, condition)) {
        continue;
      }
      if (!result.includes(issue.definition["category"])) {
        result.push(issue.definition["category"]);
      }

    }
    return result;

  }

  // The check's own no-result text from issue-definitions.json, or the general one from settings.json.
  public getNoResultText(issue: any) {
    return issue.definition?.no_result_warning || this.config.noResultWarning;
  }

  public getOverviewText(issue: any) {
    if (issue.result && this.isNoResult(issue.result)) {
      return this.getNoResultText(issue);
    }
    return issue.result?.warning ?? issue.definition?.overview_header;
  }

  public overviewCondition() {
    return this.isAllChecksPassed() ? "no_result" : "not_succeeded";
  }

  public filterByCategory(issues: any[], category: string) {
    return issues.filter(
      (issue) => issue?.definition.category === category
    )

  }

  public filterByCheckResult(issues: any[], displayCondition: string = "") {
    return issues.filter(
      (issue) => displayCondition === "" || this.isIssueDisplayed(issue, displayCondition)
    )
  }

  public datasetContext: WritableSignal<DatasetContext | null> = signal(null);
  public datasetTitle = computed(
    () => this.datasetContext()?.metadata["citation"]["title"]
  );
  public datasetPid: WritableSignal<string | null> = signal(null);
  public siteUrl: WritableSignal<string | null> = signal(null);
  public datasetUrl: Signal<string | null> = computed(
    () => `${this.siteUrl()}/dataset.xhtml?persistentId=${encodeURIComponent(this.datasetPid() ?? "")}&version=DRAFT`
  )
  public checkingStatus: WritableSignal<string|null> = signal(null);

  @Input()
  set callback(encodedCallback: string) {
    if (!encodedCallback) {
      return;
    }
    this.loadFromCallback(encodedCallback).catch((error) => {
      this.checkingStatus.set("error");
      console.error('[Checklist] Could not load Dataverse parameters:', error);
    });
  }
  private async loadFromCallback(encodedCallback: string): Promise<void> {

    const callbackUrl = this.decodeCallback(encodedCallback);
    const callback = new URL(callbackUrl);

    const params = await this.fetchJson(callback.pathname + callback.search, 'Dataverse signed callback');
    const dataverseParams = params.queryParameters ?? {};
    const signedUrls = params.signedUrls ?? [];

    const signedUrlFor = (name: string) => {
      const call = signedUrls.find((item: any) => item.name === name);
      if (!call?.signedUrl) throw new Error(`Dataverse did not provide the ${name} signed URL.`);
      return call.signedUrl;
    };

    this.siteUrl.set(String(dataverseParams.siteUrl ?? '').replace(/\/$/, ''));
    this.datasetPid.set(String(dataverseParams.datasetPid ?? ''));

    const version = await this.fetchJson(signedUrlFor('getDatasetVersion'), 'Dataset metadata request');
    this.datasetContext.set(new DatasetContext(version));
  }

  async ngOnInit() {
    await this.config.loadIssues();
    await loadChecks((this.issues() ?? []).map((issue) => issue.script));
    this.items = [
      {
        label: 'Contact Helpdesk',
        tooltip: 'Contact Helpdesk',
        icon: 'pi pi-question',
        command: () => {
    window.open(
      `mailto:${this.config.helpDeskEmail}?subject=${encodeURIComponent(`[Check-My-Dataset Review] (${this.datasetPid()})`)}`, "_top");
        },
      },
      {
        label: 'Support & Guidelines',
        tooltip: 'Support & Guidelines',
        icon: 'pi pi-book',
        command: () => {
          window.open(this.config.supportLink, "_blank");
        },
      },
    ];

  }


  private unwrap(payload: any) {
    if (!payload || payload.status === 'ERROR') throw new Error(payload?.message ?? 'Dataverse returned an error.');
    return payload.data ?? payload;
  }

  private decodeCallback(encodedCallback: string): URL {
    const base64 = encodedCallback.replace(/ /g, '+').replace(/-/g, '+').replace(/_/g, '/');
    const binary = atob(base64);
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    return new URL(new TextDecoder().decode(bytes));
  }
  private async fetchJson(url: string, label: string) {
    const response = await fetch(url, { method: 'GET', headers: { Accept: 'application/json' }, cache: 'no-store' });
    const payload = await response.json().catch(() => null);
    if (!response.ok || payload?.status === 'ERROR') {
      this.checkingStatus.set("error");
      throw new Error(payload?.message ?? `${label} failed (${response.status}).`);
    }
    return this.unwrap(payload);
  }
  constructor(
  ) {

  }
  getAllChecksSucceededHTML() {
    return this.config.allChecksSucceededHTML.replace("{dataverseName}", this.config.dataverseName).replace("{helpDeskEmail}", this.config.helpDeskEmail);
  }
}
