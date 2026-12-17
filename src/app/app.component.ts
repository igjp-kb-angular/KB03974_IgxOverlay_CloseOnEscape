import { Component, Inject, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';
import { filter, takeUntil } from 'rxjs/operators';
import { IgxOverlayService, OverlaySettings } from 'igniteui-angular';
import { MyDynamicCardComponent } from './my-dynamic-card/my-dynamic-card.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnDestroy {
  title = 'igx-overlay-close-on-escape';
  private destroy$ = new Subject<boolean>();
  private overlayId: string;

  constructor(
    @Inject(IgxOverlayService) public overlayService: IgxOverlayService
  ) {
    //  overlay service deletes the id when onClosed is called. We should clear our id
    //  also in same event
    this.overlayService
      .onClosed
      .pipe(
        filter((x) => x.id === this.overlayId),
        takeUntil(this.destroy$))
      .subscribe(() => delete this.overlayId);
  }

  public showOverlay(): void {
    if (!this.overlayId) {
      this.overlayId = this.overlayService.attach(MyDynamicCardComponent);
    }
    const overlaySettings: OverlaySettings = {
      closeOnEscape: true // プロパティを有効化
    };
    this.overlayService.show(this.overlayId, overlaySettings);
  }

  public ngOnDestroy(): void {
    this.destroy$.next(true);
    this.destroy$.complete();
  }
}
