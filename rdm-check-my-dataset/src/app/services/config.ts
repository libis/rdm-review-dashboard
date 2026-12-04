import { HttpClient } from '@angular/common/http';
import { Injectable, signal, WritableSignal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class Config {
  constructor(private http: HttpClient) {}
  private config: any;
  public issues: WritableSignal<any[] | null> = signal(null);

  loadConfig() {
    return this.http
      .get('assets/settings.json')
      .toPromise()
      .then((data) => {
        this.config = data;
      });
  }
  get apiUrl() {
    let apiUrl = this.config.apiUrl + '/api';
    return apiUrl;
  }

  get helpDeskEmail() {
    return this.config.helpDeskEmail;
  }
  get dataverseName() {
    return this.config.dataverseName;
  }
  get supportLink() {
    return this.config.supportLink;
  }
  get introHTML() {
    return this.config.introHTML;
  }
  get allChecksSucceededHTML() {
    return this.config.allChecksSucceededHTML;
  }
  get noResultWarning() {
    return this.config.noResultWarning;
  }
  async loadIssues(): Promise<void> {
    if (this.issues() !== null) {
      return;
    }
    try {
      const data = await firstValueFrom(
        this.http.get<any[]>('assets/issue-definitions.json')
      );
      this.issues.set(data ?? []);
    } catch (error) {
      console.error('[Config] Could not load issue definitions:', error);
      this.issues.set([]);
    }
  }
}
