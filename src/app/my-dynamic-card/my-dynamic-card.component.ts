import { Component, OnInit, ElementRef } from '@angular/core';

@Component({
  selector: 'app-my-dynamic-card',
  templateUrl: './my-dynamic-card.component.html',
  styleUrls: ['./my-dynamic-card.component.scss']
})
export class MyDynamicCardComponent {
  constructor(public elementRef: ElementRef) {}
}
