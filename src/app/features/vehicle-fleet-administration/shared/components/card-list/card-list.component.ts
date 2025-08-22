import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PaginatorState } from 'primeng/paginator';
import { Vehicle } from '../../../vehicle/interfaces/vehicle.interfaces';
import { count } from 'rxjs';
import { environment } from '../../../../../../environment';
import { VehicleDocument } from '../../../vehicle/interfaces/vehicle_document.interfaces';

@Component({
  selector: 'app-card-list',
  standalone: false,
  templateUrl: './card-list.component.html',
  styleUrl: './card-list.component.scss'
})
export class CardListComponent {

  @Input({ required: true }) vehicle: Vehicle | undefined

  @Input() isSelected: boolean = false;

  @Input({ required: true }) numberDocument: number = 0;

  @Input() progress: boolean = false;

  @Input() documentsRequired: string[] = [];

  @Output()
  onVehicleSelect = new EventEmitter<any>();

  @Output()
  dialogStepperEditForm = new EventEmitter<number>();

  @Output()
  dialogDocumentForm = new EventEmitter<number>();

  onCardClick() {
    this.onVehicleSelect.emit(this.vehicle);
  }

  path: string = environment.pathFile;

  first: number = 0;

  rows: number = 10;

  onPageChange(event: PaginatorState) {
    this.first = event.first ?? 0;
    this.rows = event.rows ?? 10;
  }

  stateDocument(documents: VehicleDocument[]): string {
    const countDocuments = this.filterType(documents);
    if (countDocuments.size === this.documentsRequired.length) {
      return 'Completo'
    } else {
      return 'Incompleto';
    }
  }

  severityDocument(documents: VehicleDocument[]): string {
    const countDocuments = this.filterType(documents);
    if (countDocuments.size === this.documentsRequired.length) {
      return 'success'
    } else {
      return 'warn';
    }
  }

  statePorcentageDocument(documents: VehicleDocument[]): string {
    const countDocuments = this.filterNoRepeat(documents);
    if (countDocuments) {
      return `${Math.round((countDocuments.size / this.numberDocument) * 100)}`;
    } else {
      return '0';
    }
  }

  stateColor(documents: VehicleDocument[]): string {
    const countDocuments = this.filterNoRepeat(documents);
    const porcentage = (countDocuments.size / this.numberDocument) * 100;
    if (porcentage < 30) {
      return '#f04343';
    } else if (porcentage > 30) {
      return '#f97316';
    } else {
      return '#21c45d';
    }

  }
  
  filterNoRepeat(documents: VehicleDocument[]) {
    const documentsRequired = new Set(
      documents.filter(x => x).map(x => x.vehicle_document_type)
    );
    return documentsRequired;
  }

  filterType(documents: VehicleDocument[]) {
    const documentsRequired = new Set(
      documents.filter(x =>
        x.vehicle_document_type && this.documentsRequired.includes(x.vehicle_document_type)
      ).map(x => x.vehicle_document_type)
    );
    return documentsRequired;
  }

  existImage(v: Vehicle): boolean {
    return v.vehicle_documents?.some(x => x.vehicle_document_type === 'IMAGE') ?? false;
  }

  getVehicleImageUrl(vehicle: Vehicle) {
    if (!vehicle || !vehicle.vehicle_documents) {
      return '';
    }
    const imageDoc = vehicle.vehicle_documents.find(x => x.vehicle_document_type === 'IMAGE');
    const ext = imageDoc?.file_type?.split("/").pop();
    return imageDoc?.url + '.' + ext || '';
  }

  onEdit(id: number) {
    if (id == 0) return;
    this.dialogStepperEditForm.emit(id);
  }

  onUpload(id: number) {
    if (id == 0) return;
    this.dialogDocumentForm.emit(id);
  }
}
