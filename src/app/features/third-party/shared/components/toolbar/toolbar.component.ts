import { Component, EventEmitter, Output } from '@angular/core';


@Component({
  selector: 'app-toolbar',
  standalone: false,
  templateUrl: './toolbar.component.html',
  styleUrl: './toolbar.component.scss'
})
export class ToolbarComponent {

  @Output() exportClicked = new EventEmitter<void>();

  @Output() dialogAddForm = new EventEmitter<void>();

  openNew() {
    this.dialogAddForm.emit();
  }

  deleteSelectedProducts() {
    console.log('Delete button clicked');
  }

  emitExport(event: Event) {
    this.exportClicked.emit();
  }

}
