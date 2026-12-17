import { ChangeDetectionStrategy, Component, ElementRef, inject } from '@angular/core';
import {
  IgxCardComponent,
  IgxCardContentDirective,
  IgxCardHeaderComponent,
  IgxCardHeaderSubtitleDirective,
  IgxCardHeaderTitleDirective,
} from '@infragistics/igniteui-angular/card';

@Component({
  selector: 'app-my-dynamic-card',
  templateUrl: './my-dynamic-card.html',
  styleUrl: './my-dynamic-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxCardComponent, IgxCardHeaderComponent, IgxCardHeaderTitleDirective, IgxCardHeaderSubtitleDirective, IgxCardContentDirective],
})
export class MyDynamicCard {
  // オーバーレイの位置決めに、コンポーネントの ElementRef が使われる
  public readonly elementRef = inject(ElementRef);
}
