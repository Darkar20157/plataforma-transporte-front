import { Component, EventEmitter, Input, Output } from '@angular/core';
import { StepperSection } from '../../../interfaces/fields-stepper.interfaces';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-dialog-add-stepper',
  standalone: false,
  templateUrl: './dialog-add-stepper.component.html',
  styleUrl: './dialog-add-stepper.component.scss'
})
export class DialogAddStepperComponent {

  @Input({ required: true })
  fieldStepper!: StepperSection[];

  @Output() formSubmittedEvent = new EventEmitter<any>();

  formGroups: { [step: number]: FormGroup[] } = {};
  sectionStepper: any[] = [];
  visible: boolean = false;
  formSubmitted = false;

  constructor(
    private fb: FormBuilder,
    private messageService: MessageService
  ) {
  }

  open() {
    this.visible = true;
    this.fieldStepper.forEach((step) => {
      this.sectionStepper.push({ numberStep: step.numberStepper, nameStep: step.stepper });
    });
    this.buildForms();
  }

  close() {
    this.visible = false;
    this.sectionStepper = [];
  }

  buildForms() {
    this.formGroups = {};

    this.fieldStepper.forEach(step => {
      this.formGroups[step.numberStepper] = step.forms.map(formSection => {
        const group = this.fb.group({});

        (formSection?.fields ?? []).forEach(field => {
          const validators = field.required ? [Validators.required] : [];

          if (field.label?.toLowerCase().includes('correo')) {
            validators.push(Validators.email);
          }

          group.addControl(
            this.toControlName(field.selector),
            this.fb.control('', validators)
          );
        });

        return group;
      });
    });
  }

  toControlName(selector: string): string {
    return selector.toLowerCase();
  }

  isInvalid(controlName: string, stepNumber: number, formIndex: number) {
    const formGroup = this.formGroups[stepNumber]?.[formIndex];
    if (!formGroup) return false;

    const control = formGroup.get(controlName);
    return control?.invalid && (control.touched || this.formSubmitted);
  }

  onSubmit() {
    const forms: FormGroup[] = this.fieldStepper
      .flatMap(step => this.formGroups[step.numberStepper]);

    const invalidForms = forms.filter(f => f.invalid);
    if (invalidForms.length > 0) {
      forms.forEach(f => f.markAllAsTouched());
      return;
    }

    const merged: any = forms.reduce((acc, form) => ({
      ...acc,
      ...form.getRawValue()
    }), {});

    const idFields = ['owner', 'administrative', 'provider'];
    idFields.forEach(field => {
      if (merged[field]) {
        merged[field] = { id: merged[field] };
      }
    });

    this.formSubmittedEvent.emit({
      values: merged,
      resetForm: () => {
        this.formSubmitted = false,
        forms;
      },
      closeDialog: () => this.close(),
    });
  }
}
