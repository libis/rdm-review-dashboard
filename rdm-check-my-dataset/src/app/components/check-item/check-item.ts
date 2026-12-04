import { Component, Input } from '@angular/core';
import { TooltipModule } from 'primeng/tooltip';

@Component({
  selector: 'app-check-item',
  imports: [TooltipModule],
  templateUrl: './check-item.html',
  styleUrl: './check-item.scss',
})
export class CheckItem {
  @Input() issue!: any|null;

}
