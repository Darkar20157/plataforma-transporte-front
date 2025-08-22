import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DialogAddStepperComponent } from './dialog-add-stepper.component';

describe('DialogAddStepperComponent', () => {
  let component: DialogAddStepperComponent;
  let fixture: ComponentFixture<DialogAddStepperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DialogAddStepperComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DialogAddStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
