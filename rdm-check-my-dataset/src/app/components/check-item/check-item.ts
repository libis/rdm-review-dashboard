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
  
  public getNoResultWarning() {
    return this.config.noResultWarning;
  }

}
