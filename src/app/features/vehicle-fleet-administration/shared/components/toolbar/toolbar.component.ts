import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-toolbar',
  standalone: false,
  templateUrl: './toolbar.component.html',
  styleUrl: './toolbar.component.scss'
})
export class ToolbarComponent {

  selectedStatus: string = 'incompleto';

  searchValue: any = "";

  @Output() dialogAddStepperForm = new EventEmitter<void>();

  @Output() searchData = new EventEmitter<any>();

  items = [
    {
      label: 'Update',
      icon: 'pi pi-refresh'
    },
    {
      label: 'Delete',
      icon: 'pi pi-times'
    }
  ];

  onSearchData() {
    this.searchData.emit({
      page: 0,
      size: 5,
      search: this.searchValue
    });
  }

  openNew() {
    this.dialogAddStepperForm.emit();
  }

}
