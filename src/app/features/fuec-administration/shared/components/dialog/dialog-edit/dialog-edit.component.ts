import { Component, EventEmitter, Input, Output, Provider, Signal, inject, signal } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { Subscription } from 'rxjs';


import { Contract } from '../../../../contract/interfaces/contract.interface';
import { environment } from '../../../../../../../environment';


@Component({
  standalone: false,
  selector: 'app-dialog-edit',
  templateUrl: './dialog-edit.component.html',
  styleUrls: ['./dialog-edit.component.scss'],
})
export class DialogEditComponent {

  @Input({ required: true }) fields!: Signal<any[]>;
  @Input({ required: true }) type!: string;
  @Input({ required: true }) dataToEditSignal!: Signal<Contract>;

  get dataToEdit(): any {
    return this.dataToEditSignal();
  }
  
  @Input({ required: true }) typeContractIdSignal!: Signal<number>;

  get typeContractId(): any {
    return this.typeContractIdSignal();
  }

  @Output() fileUploadSubmitted = new EventEmitter<any>();

  @Output() formEditedSubmittedEvent = new EventEmitter<any>();

  @Output() blurEvent = new EventEmitter<{ selector: string; value: string, id: number }>();

  @Output() typeDocumentChanged = new EventEmitter<string>();

  pathFile: string = environment.pathFile;
  visible = false;
  form!: FormGroup;
  formSubmitted = false;
  messageService = inject(MessageService);
  fieldsForm: any[] = [];
  selectedDocumentType: string = '';

  typeDocumentSubscription!: Subscription;

  constructor(private fb: FormBuilder) { }

  open() {
    this.fieldsForm = this.fields();
    this.buildForm();
    this.patchFormValues();
    this.visible = true;
  }

  buildForm() {
    const group: { [key: string]: any } = {};

    this.fieldsForm.forEach((field, index) => {
      const name = this.toControlName(field.selector || `field${index}`);
      const validators = field.required ? [Validators.required] : [];

      group[name] = ['', validators]; // sin valor inicial aún
    });

    this.form = this.fb.group(group);
  }

  patchFormValues() {
    if (!this.dataToEdit || !this.form) return;

    const patchedValues: Record<string, any> = {};

    this.fieldsForm.forEach((field, index) => {
      const name = this.toControlName(field.selector || `field${index}`);
      const rawValue = this.dataToEdit?.data?.[name];

      let value: any;

      if (this.isDateField(name) && typeof rawValue === 'number') {
        value = new Date(rawValue);
      } else if (field.options && typeof rawValue === 'object' && rawValue?.id !== undefined) {
        value = rawValue.id;
      } else {
        value = rawValue;
      }

      patchedValues[name] = value ?? '';
    });

    this.form.patchValue(patchedValues);

    setTimeout(() => {
      this.form.markAllAsTouched();
    }, 0);
  }


  isDateField(fieldName: string): boolean {
    return ['registration_date', 'initial_date', 'end_date', 'create_date', 'update_date'].includes(fieldName);
  }


  toControlName(selector: string): string {
    return selector.toLowerCase();
  }

  isInvalid(controlName: string) {
    const control = this.form?.get(controlName);
    return control?.invalid && (control.touched || this.formSubmitted);
  }

  onSubmit() {
    this.formSubmitted = true;
    if (this.form?.valid) {
      const trimmedValues = Object.entries(this.form.value).reduce((acc: Record<string, any>, [key, value]) => {
        acc[key] = typeof value === 'string' ? value.trim() : value;
        return acc;
      }, {} as Record<string, any>);
      this.formEditedSubmittedEvent.emit({
        id: this.typeContractId,
        values: trimmedValues,
        resetForm: () => {
          this.formSubmitted = false;
          this.form.reset();
        },
        closeDialog: () => this.closeDialog(),
      });
    }
  }

  closeDialog() {
    if (this.typeDocumentSubscription) {
      this.typeDocumentSubscription.unsubscribe();
    }
    this.visible = false;
  }
}
