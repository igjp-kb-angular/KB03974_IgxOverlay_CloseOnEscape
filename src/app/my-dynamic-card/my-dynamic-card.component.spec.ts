import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MyDynamicCardComponent } from './my-dynamic-card.component';

describe('MyDynamicCardComponent', () => {
  let component: MyDynamicCardComponent;
  let fixture: ComponentFixture<MyDynamicCardComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MyDynamicCardComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MyDynamicCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
