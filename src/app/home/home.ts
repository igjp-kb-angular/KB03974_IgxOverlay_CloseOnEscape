import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs/operators';
import { IgxButtonDirective } from '@infragistics/igniteui-angular/directives';
import { IgxOverlayService, OverlaySettings } from '@infragistics/igniteui-angular/core';
import { MyDynamicCard } from '../my-dynamic-card/my-dynamic-card';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxButtonDirective],
})
export class Home {
  private readonly overlayService = inject(IgxOverlayService);
  private overlayId?: string;

  constructor() {
    // オーバーレイが閉じられると ID が破棄されるので、こちらの ID も破棄する
    this.overlayService.closed
      .pipe(
        filter((x) => x.id === this.overlayId),
        takeUntilDestroyed(),
      )
      .subscribe(() => (this.overlayId = undefined));
  }

  protected showOverlay(): void {
    const overlaySettings: OverlaySettings = {
      closeOnEscape: true, // ESC キーでオーバーレイを閉じる
    };
    // ESC キーの監視は attach() の時点で登録されるため、attach() にも同じ設定を渡す
    this.overlayId ??= this.overlayService.attach(MyDynamicCard, overlaySettings);
    this.overlayService.show(this.overlayId, overlaySettings);
  }
}
