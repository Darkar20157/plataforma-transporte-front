import { Component, Input } from '@angular/core';
import { DataViewSection } from '../../models/data-view-section';

@Component({
  selector: 'app-data-view-panel',
  standalone: false,
  templateUrl: './data-view-panel.component.html',
  styleUrl: './data-view-panel.component.scss'
})
export class DataViewPanelComponent {

  @Input() dataView: DataViewSection[] = [];
  @Input() dataSource: any;
  @Input() type: string = '';

  selectedIndex: number = 0;


  getValue(field: any): string {
    if (!this.dataSource) return '-';

    let value = this.dataSource;

    if (field.greatGrandfatherValue) {
      value = value?.[field.greatGrandfatherValue];
    }
    if (field.grandFatherValue) {
      value = value?.[field.grandFatherValue];
    }
    if (field.fatherValue) {
      value = value?.[field.fatherValue];
    }

    const rawValue = value?.[field.selector];

    // Si el nombre del campo incluye "date", formatear como yyyy-MM-dd
    if (field.selector?.toLowerCase().includes('date') && rawValue) {
      const date = new Date(rawValue);
      if (!isNaN(date.getTime())) {
        return date.toISOString().slice(0, 10); // yyyy-MM-dd
      }
    }

    return rawValue ?? '-';
  }

  shouldShowSelector(field: any): boolean {
    if (!field?.selector) return false;

    const great = field.greatGrandfatherValue;
    const grand = field.grandFatherValue;
    const father = field.fatherValue;

    let source = this.dataSource;

    if (great && grand && father) {
      source = this.dataSource?.[great]?.[grand]?.[father];
    } else if (grand && father) {
      source = this.dataSource?.[grand]?.[father];
    }

    if (field.selector === 'business_name') {
      return !!source?.['business_name'];
    }

    const nameFields = ['first_name', 'second_name', 'last_name', 'second_last_name'];
    if (nameFields.includes(field.selector)) {
      return !source?.['business_name'];
    }

    return true; // todos los otros campos se muestran normal
  }
}
