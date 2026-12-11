import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'tots-loading-factory',
  templateUrl: './loading-factory.component.html',
  styleUrls: ['./loading-factory.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class LoadingFactoryComponent {
  @Input() isFullPage: boolean = false;
  @Input() color: string = "#80bc00";
  @Input() type: string = "square-in-bits";
}
