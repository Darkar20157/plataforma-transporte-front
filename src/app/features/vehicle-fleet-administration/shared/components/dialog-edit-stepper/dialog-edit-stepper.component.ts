import { Component, EventEmitter, Input, Output, Signal } from '@angular/core';
import { StepperSection } from '../../../interfaces/fields-stepper.interfaces';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Vehicle } from '../../../vehicle/interfaces/vehicle.interfaces';

@Component({
  selector: 'app-dialog-edit-stepper',
  standalone: false,
  templateUrl: './dialog-edit-stepper.component.html',
  styleUrl: './dialog-edit-stepper.component.scss'
})
export class DialogEditStepperComponent {
  @Input({ required: true })
  fieldStepper!: StepperSection[];

  @Output() formEditSubmittedEvent = new EventEmitter<any>();

  @Input({ required: true })
  dataToEditSignal!: Signal<Vehicle>;

  vehicleId: number | null = 0;

  formGroups: { [step: number]: FormGroup[] } = {};
  sectionStepper: any[] = [];
  visible: boolean = false;
  formSubmitted = false;

  constructor(
    private fb: FormBuilder,
  ) {
  }

  open() {
    this.visible = true;
    this.vehicleId = this.dataToEditSignal().id;
    this.fieldStepper.forEach((step) => {
      this.sectionStepper.push({ numberStep: step.numberStepper, nameStep: step.stepper });
    });
    this.buildForms();
    this.patchFormValues();
  }

  close() {
    this.visible = false;
    this.resetDialog();
  }

  resetDialog() {
    this.formSubmitted = false;
    this.sectionStepper = [];
    this.formGroups = {};
    this.vehicleId = null;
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

  patchFormValues() {
    const vehicleData = this.dataToEditSignal();

    Object.entries(this.formGroups).forEach(([stepNumber, forms], stepIndex) => {
      forms.forEach((form, formIndex) => {
        const step = this.fieldStepper.find(s => s.numberStepper === +stepNumber);
        const formSection = step?.forms?.[formIndex];
        const fields = formSection?.fields ?? [];

        Object.keys(form.controls).forEach(controlName => {
          const fieldConfig = fields.find(f => this.toControlName(f.selector) === controlName);
          let value = (vehicleData as any)[controlName];

          if (value !== undefined && value !== null) {
            // Si es campo tipo fecha, convertir milisegundos a Date
            if (fieldConfig?.type === 'date') {
              value = new Date(value);
            }
            // Si es objeto con "id", extraemos solo el id (select)
            else if (typeof value === 'object' && !Array.isArray(value) && 'id' in value) {
              value = value.id;
            }
            // Si es un array de objetos con "id" (multiselect), extraer array de ids
            else if (Array.isArray(value) && value.length > 0 && typeof value[0] === 'object' && 'id' in value[0]) {
              value = value.map((v: any) => v.id);
            }

            form.get(controlName)?.setValue(value);
          }
        });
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

  onSubmitEdit() {
    const forms: FormGroup[] = this.fieldStepper
      .flatMap(step => this.formGroups[step.numberStepper]);

    const invalidForms = forms.filter(f => f.invalid);
    if (invalidForms.length > 0) {
      forms.forEach(f => f.markAllAsTouched());
      return;
    }
    const merged: any = forms.reduce((acc, form) => ({
      ...acc,
      ...form.getRawValue(),
      state: true
    }), {});

    const idFields = ['owner', 'administrative', 'provider'];
    idFields.forEach(field => {
      if (merged[field]) {
        merged[field] = { id: merged[field], state: true };
      }
    });

    this.formEditSubmittedEvent.emit({
      id: this.vehicleId,
      values: merged,
      resetForm: () => {
        this.formSubmitted = false;
        this.resetDialog();
      },
      closeDialog: () => this.close(),
    });
  }
}
