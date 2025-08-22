import { Component, EventEmitter, inject, Input, Output, Signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { Subscription } from 'rxjs';
import { environment } from '../../../../../../../environment';

@Component({
  selector: 'app-dialog-view',
  standalone: false,
  templateUrl: './dialog-view.component.html',
  styleUrl: './dialog-view.component.scss'
})
export class DialogViewComponent {

  @Input() dataViewSignal!: any;

  get dataView() {
    return this.dataViewSignal();
  }

  @Input() dataToViewSignal!: Signal<any>;
  get dataToView() {
    return this.dataToViewSignal();
  }

  @Input() type!: string;

  visible: boolean = false;

  constructor() {}

  open() {
    console.log(this.dataToView);
    this.visible = true;
  }

  closeDialog() {
    this.visible = false;
  }
}
