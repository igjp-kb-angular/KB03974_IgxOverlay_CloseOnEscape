import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { IgxOverlayService, IgxCardModule } from 'igniteui-angular';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MyDynamicCardComponent } from './my-dynamic-card/my-dynamic-card.component';

@NgModule({
  declarations: [
    AppComponent,
    MyDynamicCardComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    IgxCardModule
  ],
  providers: [IgxOverlayService],
  bootstrap: [AppComponent]
})
export class AppModule {
}
