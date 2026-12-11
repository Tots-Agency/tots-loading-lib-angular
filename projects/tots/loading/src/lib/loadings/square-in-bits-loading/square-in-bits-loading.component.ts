import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'tots-square-in-bits-loading',
  templateUrl: './square-in-bits-loading.component.html',
  styleUrls: ['./square-in-bits-loading.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class SquareInBitsLoadingComponent {
  @Input() isFullPage: boolean = false;
  @Input() bgColor: string = "transparent";
  @Input() color: string = "#80bc00";
}
