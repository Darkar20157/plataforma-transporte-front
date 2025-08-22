import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DialogEditStepperComponent } from './dialog-edit-stepper.component';

describe('DialogEditStepperComponent', () => {
  let component: DialogEditStepperComponent;
  let fixture: ComponentFixture<DialogEditStepperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DialogEditStepperComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DialogEditStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
