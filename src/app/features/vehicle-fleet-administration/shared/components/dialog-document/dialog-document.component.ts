import { Component, EventEmitter, Input, Output, Signal } from '@angular/core';
import { Vehicle } from '../../../vehicle/interfaces/vehicle.interfaces';
import { CategoryItem } from '../../../../../shared/models/category-item.interface';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { environment } from '../../../../../../environment';
import { VehicleDocument } from '../../../vehicle/interfaces/vehicle_document.interfaces';

@Component({
  selector: 'app-dialog-document',
  standalone: false,
  templateUrl: './dialog-document.component.html',
  styleUrl: './dialog-document.component.scss'
})
export class DialogDocumentComponent {

  @Input({ required: true }) dataToDocumentSignal!: Signal<Vehicle>;
  get data(): Vehicle {
    return this.dataToDocumentSignal();
  }

  get vehicleDocuments(): VehicleDocument[] {
    return this.data?.vehicle_documents ?? [];
  }

  @Input()
  categorySelector: CategoryItem[] = [];

  @Output() formSubmittedEvent = new EventEmitter<any>();
  @Output() deleteDocumentEvent = new EventEmitter<any>();

  get categoriesWithDocuments() {
    if (!this.data?.vehicle_documents || !this.categorySelector) return [];
    return this.categorySelector.filter(category =>
      this.data?.vehicle_documents?.some(doc => doc.vehicle_document_type === category.value)
    );
  }

  categorySelected: string = '';

  fieldsForm: any[] = []; // Campos dinámicos según la categoría
  form: FormGroup | null = null;

  path: string = environment.pathFile;

  selectedTab: string = '';


  tabs = [
    { route: 'dashboard', label: 'Dashboard', icon: 'pi pi-home' },
    { route: 'transactions', label: 'Transactions', icon: 'pi pi-chart-line' },
    { route: 'products', label: 'Products', icon: 'pi pi-list' },
    { route: 'messages', label: 'Messages', icon: 'pi pi-inbox' }
  ];

  visible: boolean = false;

  constructor(private fb: FormBuilder) { }

  open() {
    this.visible = true;
  }

  close() {
    this.visible = false;
    this.form = null;
    this.fieldsForm = [];
  }

  changeTypeCategory(categoryValue: string) {
    this.categorySelected = categoryValue;
    const selectedCategory = this.categorySelector.find((cat) => cat.value === categoryValue);
    if (!selectedCategory) return;

    if (selectedCategory && selectedCategory.fields) {

      this.fieldsForm = selectedCategory.fields.map(f => {
        if (f.type === 'input') {
          return { ...f, type: 'input', typeInput: 'text' };
        }
        return { ...f, type: 'date', typeInput: 'date' }; // Asumimos 'date' como predeterminado si no es 'input'
      });

      const group: { [key: string]: any } = {};
      for (const field of selectedCategory.fields) {
        group[this.toControlName(field.selector)] = field.required
          ? [null, Validators.required]
          : [null];
      }

      this.form = this.fb.group(group);
    }
  }

  getVehicleImageUrl(vehicle: Vehicle) {
    if (!vehicle || !vehicle.vehicle_documents) {
      return '';
    }
    const imageDoc = vehicle.vehicle_documents.find(x => x.vehicle_document_type === 'IMAGE');
    if (!imageDoc) {
      return '';
    }
    return imageDoc?.url + '.' + imageDoc?.file_type || '';
  }

  getVehicleDocumentUrl(vehicle: Vehicle, type: string): string {
    if (!vehicle || !vehicle.vehicle_documents) {
      return '';
    }
    const doc = vehicle.vehicle_documents.find(x => x.vehicle_document_type === type);
    return doc?.url + '.' + doc?.file_type || '';
  }

  getVehicleDocumentsByType(vehicle: Vehicle, type: string): VehicleDocument[] {
    if (!vehicle || !vehicle.vehicle_documents) {
      return [];
    }
    return vehicle.vehicle_documents.filter(x => x.vehicle_document_type === type);
  }

  onPreviewDocumentByUrl(url: string): void {
    if (url) {
      window.open(this.path + '/' + url, '_blank');
    }
  }

  getLabelTitle(vehicle: Vehicle, type: string): string {
    return vehicle.vehicle_documents?.find(doc => doc.vehicle_document_type === type)?.filename ?? '';
  }

  getFields(selectedTab: string): any[] {
    const categoryFields = this.categoriesWithDocuments.find(category => category.value === selectedTab)?.fields || [];
    return categoryFields;
  }

  getLabelDescription(field: any, selectedTab: string): string {
    // Buscar el documento del tipo seleccionado
    const document = this.data.vehicle_documents?.find(
      doc => doc.vehicle_document_type === selectedTab
    );

    // Obtener el valor del campo correspondiente
    const value = document ? document[field.selector as keyof VehicleDocument] : undefined;

    // Formatear la fecha si existe, en formato yyyy-MM-dd
    const formattedValue = (value && (typeof value === 'string' || typeof value === 'number' || value instanceof Date))
      ? new Date(value).toISOString().split('T')[0]  // yyyy-MM-dd
      : '';

    return `${this.getLabelTextSmall(field.label)}: ${formattedValue}`;
  }

  getLabelTextSmall(text: string): string {
    if (text === 'Fecha de Expedición') {
      return 'Fecha de Exp. ';
    } else if (text === 'Fecha de Vencimiento') {
      return 'Fecha de Venc. ';
    }
    return text;
  }

  toControlName(selector: string): string {
    return selector.replace(/\./g, '_');
  }

  isInvalid(controlName: string): boolean {
    const control = this.form?.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onFileSelected(file: File) {
    const formData = new FormData();
    formData.append('file', file);
    this.onSubmit(formData)
  }

  onSubmit(formData: FormData) {
    if (this.form?.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const formValue = this.form?.value;
    if (this.categorySelected != '') {
      formData.append('type', this.categorySelected);
    }
    if (formValue?.date_all_documents) {
      formData.append('dateAllDocuments', formValue.date_all_documents);
    }
    if (formValue?.operation_card_nro) {
      formData.append('operationCardNro', formValue.operation_card_nro);
    }
    if (formValue?.registration_date) {
      formData.append('registrationDate', formValue.registration_date);
    }
    if (formValue?.expedition_date) {
      formData.append('expeditionDate', formValue.expedition_date);
    }
    if (formValue?.effective_start_date) {
      formData.append('effectiveStartDate', formValue.effective_start_date);
    }
    if (formValue?.effective_end_date) {
      formData.append('effectiveEndDate', formValue.effective_end_date);
    }

    this.formSubmittedEvent.emit({
      id: this.data.id,
      formData: formData,
      closeDialog: () => this.close(),
    });
  }

  onDeleteDocumentByurl(vehicleDocumentId: number): void {
    if (vehicleDocumentId > 0) {
      this.deleteDocumentEvent.emit({
        id: vehicleDocumentId,
        closeDialog: () => this.close(),
      })
    }
  }
}
