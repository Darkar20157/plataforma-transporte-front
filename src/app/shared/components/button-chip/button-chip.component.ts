import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button-chip',
  standalone: false,
  templateUrl: './button-chip.component.html',
  styleUrl: './button-chip.component.scss'
})
export class ButtonChipComponent {
  @Input() label: string = '';
  @Input() color: 'success' | 'warn' | 'danger' | 'info' | 'secondary' | 'help' | 'primary' = 'primary';
  @Input() value: string = ''; // Valor que representa este botón
  @Input() selectedValue: string = ''; // Valor actualmente seleccionado (viene del padre)
  @Output() selectedValueChange = new EventEmitter<string>();

  onClick() {
    if (this.selectedValue !== this.value) {
      this.selectedValueChange.emit(this.value);
    }
  }

  get isActive(): boolean {
    return this.value === this.selectedValue;
  }

  getButtonClasses(): any {
    return {
      ['p-button-' + this.color]: this.isActive,
      'p-button-outlined': !this.isActive
    };
  }

}
