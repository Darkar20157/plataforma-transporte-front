import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
import { CategoryItem } from '../../models/category-item.interface';
import { VehicleDocument } from '../../../features/vehicle-fleet-administration/vehicle/interfaces/vehicle_document.interfaces';

@Component({
  selector: 'app-category-selector',
  standalone: false,
  templateUrl: './category-selector.component.html',
  styleUrl: './category-selector.component.scss'
})
export class CategorySelectorComponent {

  @Input() categories: CategoryItem[] = [];
  @Input() selected: string | null = null;
  @Input() documents: VehicleDocument[] = [];
  @Output() selectedChange = new EventEmitter<string>();

  documentsNoRepeat: VehicleDocument[] = []

  ngOnChanges(changes: SimpleChanges) {
    if (changes['documents'] && changes['documents'].currentValue) {
      const noRepeat = new Set(
        this.documents.map(x => x.vehicle_document_type)
      )
    }
  }

  checkDocumentExists(categoryValue: string): boolean {
    return this.documents?.some(doc => doc.vehicle_document_type === categoryValue) ?? false;
  }

  select(value: string) {
    this.selected = value;
    this.selectedChange.emit(value);
  }

}
