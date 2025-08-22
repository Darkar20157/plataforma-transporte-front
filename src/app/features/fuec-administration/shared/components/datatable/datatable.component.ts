import { Component, EventEmitter, Input, Output, Signal, ViewChild } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { Table, TableLazyLoadEvent } from 'primeng/table';
import { Contract } from '../../../contract/interfaces/contract.interface';
import { Fuec } from '../../../fuec/interfaces/fuec.interface';

export const typeContracts: any = {
  CONTRACT_BUSINESS_TRANSPORT: 'Contrato para transporte de empleados',
  STUDENT_TRANSPORT_CONTRACT: 'Contrato para transporte de estudiantes',
  CONTRACT_TOURIST_TRANSPORT: 'Contrato para transporte turístico',
  CONTRACT_SPECIFIC_GROUP_USERS: 'Contrato para grupos específicos de usuarios',
  HEALTH_TRANSPORTATION_CONTRACT: 'Contrato para transporte de salud'
}

@Component({
  selector: 'app-datatable',
  standalone: false,
  templateUrl: './datatable.component.html',
  styleUrl: './datatable.component.scss'
})
export class DatatableComponent {

  @Output() dialogEditForm = new EventEmitter<number>();

  @Output() dialogViewData = new EventEmitter<number>();

  @Output() dialogDeleteData = new EventEmitter<number>();

  @Output() dialogDocumentData = new EventEmitter<number>();

  @Output() rowId = new EventEmitter<number>();

  @Output() lazyLoad = new EventEmitter<TableLazyLoadEvent>();

  @Input({ required: true })
  datatableField!: Signal<any[]>;

  @Input({ required: true })
  activityUser!: Signal<MenuItem[]> | null;

  @Input({ required: true })
  data!: (Contract | Fuec)[];

  @Input({ required: true })
  type!: string;

  @Input({ required: true })
  totalRecords!: number;

  @ViewChild('dt') table!: Table;

  searchValue: any = "";

  selectedClients: any;

  representatives!: any[];

  statuses!: any[];

  loading: boolean = false;

  activityValues: number[] = [0, 100];

  columns: { field: string; header: string }[] = [];

  ngOnInit() {
    this.columns = this.datatableField().map(field => ({
      field: field.value,
      header: field.name
    }));
  }

  clear(dt: any) {
    this.searchValue = '';
    dt.clear();
  }

  onSearchDataTable() {
    this.lazyLoad.emit({
      first: 0,
      rows: 5,
      globalFilter: this.searchValue
    } as TableLazyLoadEvent);
  }

  exportToCSV() {
    this.table.exportCSV();
  }

  get activity(): MenuItem[] | null {
    return this.activityUser?.() ?? null;
  }

  getActivity(clientId: number): MenuItem[] | null {
    return (this.activityUser?.() ?? []).map(item => {
      if (item.icon === 'pi pi-pencil') {
        return {
          ...item,
          command: () => {
            this.dialogEditForm.emit(clientId);
          }
        }
      }
      if (item.icon === 'pi pi-eye') {
        return {
          ...item,
          command: () => {
            this.dialogViewData.emit(clientId);
          }
        }
      }
      if (item.icon === 'pi pi-trash') {
        return {
          ...item,
          command: () => {
            this.dialogDeleteData.emit(clientId);
          }
        }
      }
      if (item.icon === 'pi pi-file-arrow-up') {
        return {
          ...item,
          command: () => {
            this.dialogDocumentData.emit(clientId);
          }
        }
      }
      if (item.icon === 'pi pi-download') {
        return {
          ...item,
          command: () => {
            this.rowId.emit(clientId);
          }
        }
      }
      return item;
    });
  }

  getFullName(row: any, field: any): string {
    const father = row[field.valueFather] || {};
    return `${father.first_name ?? ''} 
    ${father.last_name ?? ''}`.trim() ||
      `${father.business_name ?? ''}`.trim() || '+';
  }

  getProgressBar(row: any, field: any): number {
    const father = row[field.valueFather];
    if (father.third_party_document.length > field.maxDocuments) {
      return 100;
    }
    const porcentage = (father.third_party_document.length / field.maxDocuments) * 100;
    return porcentage;
  }

  getColorProgressBar(row: any, field: any) {
    const value = this.getProgressBar(row, field);
    if (value > 66.6) {
      return '#14805c';
    } else if (value > 33.33 && value <= 66.6) {
      return '#e89a2c';
    } else {
      return '#de4733';
    }

  }

  getAvatarLabel(row: any, field: any): string {
    const name = (row[field.valueFather]?.first_name || row[field.valueFather]?.business_name) ?? '';
    return name.charAt(0) || '?';
  }

  getCellValue(row: any, field: any): string {
    if (field.value.includes('date')) {
      return row[field.value]
        ? new Date(row[field.value]).toISOString().slice(0, 10)
        : '-';

    }
    if (field.value.includes('type_contract')) {
      return typeContracts[row[field.value]] || '-';
    }
    if (field.valueFather) {
      return row[field.valueFather]?.[field.value] ?? '-';
    }
    return row[field.value] ?? '-';
  }
}
