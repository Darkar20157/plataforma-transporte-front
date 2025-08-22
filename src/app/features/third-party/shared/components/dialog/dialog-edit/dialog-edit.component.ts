import { Component, EventEmitter, Input, Output, Provider, Signal, inject, signal } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { Subscription } from 'rxjs';
import { Client } from '../../../../client/interfaces/client.interface';
import { environment } from '../../../../../../../environment';
import { Administrative } from '../../../../administrative/interfaces/administrative.interface';
import { Owner } from '../../../../owner/interfaces/owner.interface';
import { Driver } from '../../../../driver/interfaces/driver.interfaces';


@Component({
  standalone: false,
  selector: 'app-dialog-edit',
  templateUrl: './dialog-edit.component.html',
  styleUrls: ['./dialog-edit.component.scss'],
})
export class DialogEditComponent {

  @Input({ required: true }) fields!: Signal<any[]>;
  @Input({ required: true }) type!: string;
  @Input({ required: true }) dataToEditSignal!: Signal<Client | Provider | Administrative | Owner | Driver>;
  @Input( {required: true }) pathAvatar!: Signal<string>;
  get path(): string {
    return this.pathAvatar();
  }

  get dataToEdit(): any {
    return this.dataToEditSignal();
  }

  //Client, Provider, Driver, Owner, Administrative
  @Input({ required: true }) typeThirdPartyIdSignal!: Signal<number>;

  get typeThirdPartyId(): any {
    return this.typeThirdPartyIdSignal();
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

    const control = this.form.get('type_document');
    if (control) {
      control.valueChanges.subscribe(value => {
        this.typeDocumentChanged.emit(value);
        this.updateVisibleFields();
      })
    }
    if (this.dataToEdit) {
      const type = this.dataToEdit['type_document'];
      if (type) {
        this.selectedDocumentType = type;
      }
      this.form.get('type_document')?.setValue(type);
      this.updateVisibleFields();

      Object.keys(this.form.controls).forEach((key) => {
        const control = this.form.get(key);
        if (control && this.dataToEdit[key] !== undefined) {
          control.setValue(this.dataToEdit[key]);
        }
      });
    }

    this.form.get('type_document')?.valueChanges.subscribe(value => {
      this.selectedDocumentType = value;
      this.typeDocumentChanged.emit(value);
      this.updateVisibleFields();
    });
    this.visible = true;
  }

  updateVisibleFields() {
    const controlValue = this.form.get('type_document')?.value;

    const naturalFields = ['first_name', 'second_name', 'last_name', 'second_last_name'];
    const nitFields = ['business_name', 'verification_digit'];

    const allFields = [...naturalFields, ...nitFields];

    // Primero limpiar validadores
    allFields.forEach(field => {
      const control = this.form.get(field);
      if (control) {
        control.clearValidators();
        control.updateValueAndValidity();
      }
    });

    // Obtener el estado original de 'required' desde fieldsForm
    const getFieldRequired = (selector: string) => {
      const original = this.fieldsForm.find(f => f.selector?.toLowerCase() === selector.toLowerCase());
      return original?.required ?? false;
    };

    // Ahora sí, volver a aplicar los validadores según tipo y config original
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


  buildForm() {
    const group: { [key: string]: any } = {};
    this.fieldsForm.forEach((field, index) => {
      const name = this.toControlName(field.selector || `field${index}`);
      const validators = field.required ? [Validators.required] : [];

      if (field.label?.toLowerCase().includes('correo')) {
        validators.push(Validators.email);
      }

      group[name] = ['', validators];
    });
    this.form = this.fb.group(group);
  }

  firstLetter(): string {
    if (this.dataToEdit?.first_name === null || this.dataToEdit?.first_name === "") {
      return this.dataToEdit?.business_name.charAt(0);
    }else{
      return this.dataToEdit?.first_name.charAt(0);
    }
  }

  toControlName(selector: string): string {
    return selector.toLowerCase();
  }

  isInvalid(controlName: string) {
    const control = this.form?.get(controlName);
    return control?.invalid && (control.touched || this.formSubmitted);
  }

  onBlurField(selector: string) {
    const value = this.form.get(this.toControlName(selector))?.value;
    const id = this.dataToEdit.id
    this.blurEvent.emit({ selector, value, id });
  }

  onSubmit() {
    this.formSubmitted = true;
    if (this.form?.valid) {
      const trimmedValues = Object.entries(this.form.value).reduce((acc: Record<string, any>, [key, value]) => {
        acc[key] = typeof value === 'string' ? value.trim() : value;
        return acc;
      }, {} as Record<string, any>);
      this.formEditedSubmittedEvent.emit({
        id: this.typeThirdPartyId,
        values: trimmedValues,
        resetForm: () => {
          this.formSubmitted = false;
          this.form.reset();
        },
        closeDialog: () => this.closeDialog(),
      });
    }
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) {
      const fileSelected = input.files[0];
      this.fileUploadSubmitted.emit({
        id: this.dataToEdit.id,
        file: fileSelected
      });
    }
  }

  closeDialog() {
    if (this.typeDocumentSubscription) {
      this.typeDocumentSubscription.unsubscribe();
    }
    this.pathAvatar;
    this.visible = false;
  }
}
