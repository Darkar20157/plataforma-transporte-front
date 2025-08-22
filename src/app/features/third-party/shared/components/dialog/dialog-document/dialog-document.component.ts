import { Component, EventEmitter, Input, Output, Signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { PrimeNG } from 'primeng/config';
import { UploadEvent } from 'primeng/fileupload';
import { DocumentType } from '../../../../interfaces/enums/DocumentType';
import { ThirdPartyDocument } from '../../../../interfaces/third-party-document.interfaces';
import { environment } from '../../../../../../../environment';

@Component({
  selector: 'app-dialog-document',
  standalone: false,
  templateUrl: './dialog-document.component.html',
  styleUrl: './dialog-document.component.scss'
})
export class DialogDocumentComponent {

  @Input({ required: true })
  type!: string;

  @Input({ required: true })
  fieldsForm: any[] = [];

  @Input({ required: false })
  typeThirdPartyIdSignal!: Signal<number>;

  @Input({ required: true })
  dataToDocumentSignal!: Signal<ThirdPartyDocument[] | []>

  extendsPath: string = environment.pathFile;

  get typeThirdPartyId(): any {
    return this.typeThirdPartyIdSignal();
  }

  @Output() onSubmitDocument = new EventEmitter<any>();

  visible: boolean = false;

  uploadedFiles: any[] = [];

  formGroups: { [section: string]: FormGroup } = {};

  formSubmitted = false;

  replacedDocuments: { [section: string]: boolean } = {};


  constructor(
    private fb: FormBuilder,
  ) { }


  open() {
    this.visible = true;
    this.buildForm();
  }

  closeDialog() {
    this.visible = false;
    this.resetFormData();
  }

  resetFormData() {
    this.formGroups = {};
    this.replacedDocuments = {};
  }


  buildForm() {
    this.formGroups = {};

    const rawDocuments = this.dataToDocumentSignal();
    const documents: ThirdPartyDocument[] = Array.isArray(rawDocuments) ? rawDocuments : [];

    this.fieldsForm.forEach((fieldSection) => {
      const group: { [key: string]: any } = {};

      const sectionLower = fieldSection.section.toLowerCase();
      let documentType: DocumentType | undefined;

      switch (true) {
        case sectionLower.includes('licencia'):
          documentType = DocumentType.LICENSE;
          break;
        case sectionLower.includes('cedula'):
          documentType = DocumentType.CEDULA;
          break;
        case sectionLower.includes('hoja de vida'):
          documentType = DocumentType.CV;
          break;
        case sectionLower.includes('simit'):
          documentType = DocumentType.SIMIT;
          break;
        case sectionLower.includes('seguridad social'):
          documentType = DocumentType.SOCIAL_SECURITY;
          break;
        case sectionLower.includes('rut'):
          documentType = DocumentType.RUT;
          break;
        default:
          documentType = undefined;
      }

      const matchingDocument = documents.find(d => d.document_type === documentType);

      fieldSection.fields.forEach((field: { selector: string; required: any; label: string; type: string; }, index: any) => {
        const name = this.toControlName(field.selector || `field${index}`);
        const validators = field.required ? [Validators.required] : [];

        if (field.label?.toLowerCase().includes('correo')) {
          validators.push(Validators.email);
        }

        let defaultValue: any = field.type === 'select' ? null : '';

        if (matchingDocument && field.selector in matchingDocument) {
          const rawValue = (matchingDocument as any)[field.selector];

          if (field.type === 'date') {
            defaultValue = rawValue ? new Date(rawValue) : null;
          } else {
            defaultValue = rawValue;
          }
        }

        group[name] = [defaultValue, validators];
      });

      this.formGroups[fieldSection.section] = this.fb.group(group);
    });
  }


  toControlName(selector: string): string {
    return selector.toLowerCase();
  }

  isInvalid(section: string, controlName: string) {
    const form = this.formGroups[section];
    const control = form?.get(controlName);
    return control?.invalid && (control?.touched || this?.formSubmitted);
  }

  onUpload(event: any, section: string, field: any) {
    const form = this.formGroups[section];
    const controlName = this.toControlName(field.selector);
    const file = event;

    if (file && form?.get(controlName)) {
      form.get(controlName)!.setValue(file);
    }
  }

  onSubmit(section: string) {
    const form = this.formGroups[section];
    this.formSubmitted = true;

    let documentType: DocumentType;

    switch (true) {
      case section.toLowerCase().includes('licencia'):
        documentType = DocumentType.LICENSE;
        break;
      case section.toLowerCase().includes('cedula'):
        documentType = DocumentType.CEDULA;
        break;
      case section.toLowerCase().includes('hoja de vida'):
        documentType = DocumentType.CV;
        break;
      case section.toLowerCase().includes('simit'):
        documentType = DocumentType.SIMIT;
        break;
      case section.toLowerCase().includes('seguridad social'):
        documentType = DocumentType.SOCIAL_SECURITY;
        break;
      case section.toLowerCase().includes('rut'):
        documentType = DocumentType.RUT;
        break;
      default:
        return;
    }

    this.onSubmitDocument.emit(
      {
        id: this.typeThirdPartyId,
        value: form.value,
        section: documentType
      }
    );
  }

  getDocumentUrl(section: string): string | null {
    const docs = this.dataToDocumentSignal();
    if (!Array.isArray(docs)) return null;

    const lower = section.toLowerCase();
    let docType: DocumentType | undefined;

    switch (true) {
      case lower.includes('licencia'):
        docType = DocumentType.LICENSE;
        break;
      case lower.includes('cedula'):
        docType = DocumentType.CEDULA;
        break;
      case lower.includes('hoja de vida'):
        docType = DocumentType.CV;
        break;
      case lower.includes('simit'):
        docType = DocumentType.SIMIT;
        break;
      case lower.includes('seguridad social'):
        docType = DocumentType.SOCIAL_SECURITY;
        break;
      case lower.includes('rut'):
        docType = DocumentType.RUT;
        break;
      default:
        return null;
    }

    const found = docs.find(d => d.document_type === docType);
    if (!found) return null;
    return this.extendsPath + "/" + found?.url;
  }

  getDocumentFilename(section: string): string | null {
    const docs = this.dataToDocumentSignal();
    if (!Array.isArray(docs)) return null;

    const lower = section.toLowerCase();
    let docType: DocumentType | undefined;
    switch (true) {
      case lower.includes('licencia'):
        docType = DocumentType.LICENSE;
        break;
      case lower.includes('cedula'):
        docType = DocumentType.CEDULA;
        break;
      case lower.includes('hoja de vida'):
        docType = DocumentType.CV;
        break;
      case lower.includes('simit'):
        docType = DocumentType.SIMIT;
        break;
      case lower.includes('seguridad social'):
        docType = DocumentType.SOCIAL_SECURITY;
        break;
      case lower.includes('rut'):
        docType = DocumentType.RUT;
        break;
      default:
        return null;
    }

    const found = docs.find(d => d.document_type === docType);
    return found?.filename || null;
  }

  resetUpload(section: string): void {
    const formGroup = this.formGroups[section];
    if (formGroup) {
      const controlName = Object.keys(formGroup.controls).find(key => key.includes('document') || key.includes('file'));
      if (controlName) {
        formGroup.get(controlName)?.reset();
      }
    }

    // 🚨 Marcar como reemplazado
    this.replacedDocuments[section] = true;
  }

}
