import { Component, EventEmitter, inject, Input, Output, Provider, Signal } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-dialog-add',
  standalone: false,
  templateUrl: './dialog-add.component.html',
  styleUrl: './dialog-add.component.scss'
})
export class DialogAddComponent {

  @Input({ required: true })
  fields!: Signal<any[]>;

  @Input({ required: true })
  type!: string;

  @Input({ required: false }) set preloadData(data: any) {
    if (!data || !this.form) return;
    this.form.patchValue(data);
  }

  @Output() formSubmittedEvent = new EventEmitter<any>();

  @Output() typeDocumentChanged = new EventEmitter<string>();

  @Output() blurEvent = new EventEmitter<{ selector: string, value: string, id: number }>();

  fieldsForm: any[] = [];

  visible: boolean = false;

  form!: FormGroup;

  formSubmitted = false;

  typeDocumentSubscription!: Subscription;

  messageService = inject(MessageService);

  constructor(
    private fb: FormBuilder,
  ) {
  }

  buildForm() {
    const group: { [key: string]: any } = {};
    this.fieldsForm.forEach((field, index) => {
      const name = this.toControlName(field.selector || `field${index}`);
      const validators = field.required ? [Validators.required] : [];

      if (field.label?.toLowerCase().includes('correo')) {
        validators.push(Validators.email);
      }

      const defaultValue = field.type === 'select' ? null : '';

      group[name] = [defaultValue, validators];
    });

    this.form = this.fb.group(group);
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
      this.formSubmittedEvent.emit({
        values: trimmedValues,
        resetForm: () => {
          this.formSubmitted = false;
          this.form.reset();
        },
        closeDialog: () => this.closeDialog(),
      });
    }
  }

  open() {
    this.fieldsForm = this.fields();
    this.buildForm();
    this.visible = true;

    const control = this.form.get('type_document');
    if (control) {
      control.valueChanges.subscribe(value => {
        this.typeDocumentChanged.emit(value);
        this.updateVisibleFields();
      })
    }
  }

  updateVisibleFields() {
    const controlValue = this.form.get('type_document')?.value;

    const naturalFields = [
      'first_name',
      'second_name',
      'last_name',
      'second_last_name',
    ];
    const nitFields = ['business_name', 'verification_digit'];

    const allFields = [...naturalFields, ...nitFields];

    allFields.forEach(field => {
      const control = this.form.get(field);
      if (control) {
        control.clearValidators();
        control.updateValueAndValidity();
      }
    });

    const getFieldRequired = (selector: string) => {
      const original = this.fieldsForm.find(f => f.selector?.toLowerCase() === selector.toLowerCase());
      return original?.required ?? false;
    };

    if (controlValue === 'NIT') {
      nitFields.forEach(field => {
        const control = this.form.get(field);
        if (control && getFieldRequired(field)) {
          control.setValidators([Validators.required]);
          control.updateValueAndValidity();
        }
      });
      // Limpia natural fields opcionalmente
      naturalFields.forEach(field => {
        this.form.get(field)?.setValue('');
      });
    } else {
      naturalFields.forEach(field => {
        const control = this.form.get(field);
        if (control && getFieldRequired(field)) {
          control.setValidators([Validators.required]);
          control.updateValueAndValidity();
        }
      });
      nitFields.forEach(field => {
        this.form.get(field)?.setValue('');
      });
    }
  }

  onBlurField(selector: string) {
    const value = this.form.get(this.toControlName(selector))?.value;
    this.blurEvent.emit({ selector: selector, value: value, id: 0 });
    ;
    if (selector === 'password' || selector === 'password_confirm') {
      ;
      const password = this.form.get('password')?.value;
      const confirmPassword = this.form.get('password_confirm')?.value;

      const passwordControl = this.form.get('password');
      const confirmPasswordControl = this.form.get('password_confirm');

      if (password && confirmPassword && password !== confirmPassword) {
        passwordControl?.setErrors({ notMatch: true });
        confirmPasswordControl?.setErrors({ notMatch: true });
      } else {
        // Si están vacíos o coinciden, eliminamos el error notMatch
        if (passwordControl?.hasError('notMatch')) {
          passwordControl.setErrors(null);
        }
        if (confirmPasswordControl?.hasError('notMatch')) {
          confirmPasswordControl.setErrors(null);
        }
      }
    }
  }


  closeDialog() {
    if (this.typeDocumentSubscription) {
      this.typeDocumentSubscription.unsubscribe();
    }
    this.visible = false;
  }

}