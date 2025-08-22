import { Component, EventEmitter, Input, Output, Signal, ViewChild } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { Table, TableLazyLoadEvent } from 'primeng/table';
import { Client } from '../../../client/interfaces/client.interface';
import { Provider } from '../../../provider/interfaces/provider.interface';
import { Administrative } from '../../../administrative/interfaces/administrative.interface';
import { Owner } from '../../../owner/interfaces/owner.interface';
import { Driver } from '../../../driver/interfaces/driver.interfaces';
import { User } from '../../../../system-management/interfaces/user.interface';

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

  @Input({ required: true })
  datatableField!: Signal<any[]>;

  @Input({ required: true })
  activityUser!: Signal<MenuItem[]> | null;

  @Input({ required: true })
  data!: (Client | Provider | Administrative | Owner | Driver | User)[];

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

  @Output() lazyLoad = new EventEmitter<TableLazyLoadEvent>();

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
    if (father) {
      if (father?.third_party_document.length > field.maxDocuments) {
        return 100;
      }
      const porcentage = (father?.third_party_document?.length / field?.maxDocuments) * 100;
      return porcentage;
    }
    return 0;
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
    if (field.valueFather) {
      return row[field.valueFather]?.[field.value] ?? '-';
    }
    return row[field.value] ?? '-';
  }
}
