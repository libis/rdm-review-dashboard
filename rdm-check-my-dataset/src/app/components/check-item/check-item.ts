import { Component, inject, Input } from '@angular/core';
import { TooltipModule } from 'primeng/tooltip';
import { Config } from '../../services/config';

@Component({
  selector: 'app-check-item',
  imports: [TooltipModule],
  templateUrl: './check-item.html',
  styleUrl: './check-item.scss',
})
export class CheckItem {
  @Input() issue!: any|null;
  private readonly config = inject(Config);
  
  // The check's own no-result text from issue-definitions.json, or the general one from settings.json.
  public getNoResultText() {
    return this.issue?.definition?.no_result_warning || this.config.noResultWarning;
  }

  public isNoResult() {
    return this.issue?.result?.result == null && !this.issue?.result?.warning;
  }

}
