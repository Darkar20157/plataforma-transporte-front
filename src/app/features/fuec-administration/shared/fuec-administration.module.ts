import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';


import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { AvatarModule } from 'primeng/avatar';
import { AvatarGroupModule } from 'primeng/avatargroup';
import { BadgeModule } from 'primeng/badge';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { DatePickerModule } from 'primeng/datepicker';
import { Dialog, DialogModule } from 'primeng/dialog';
import { DividerModule } from 'primeng/divider';
import { DropdownModule } from 'primeng/dropdown';
import { DialogService, DynamicDialogModule } from 'primeng/dynamicdialog';
import { FieldsetModule } from 'primeng/fieldset';
import { FileUpload, FileUploadModule } from 'primeng/fileupload';
import { FloatLabelModule } from 'primeng/floatlabel';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputMaskModule } from 'primeng/inputmask';
import { InputTextModule } from 'primeng/inputtext';
import { KeyFilterModule } from 'primeng/keyfilter';
import { MessageModule } from 'primeng/message';
import { MultiSelectModule } from 'primeng/multiselect';
import { ProgressBarModule } from 'primeng/progressbar';
import { SelectModule } from 'primeng/select';
import { SliderModule } from 'primeng/slider';
import { SpeedDialModule } from 'primeng/speeddial';
import { SplitterModule } from 'primeng/splitter';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { ToggleButtonModule } from 'primeng/togglebutton';
import { ToolbarModule } from 'primeng/toolbar';
import { TooltipModule } from 'primeng/tooltip';
import { TextareaModule } from 'primeng/textarea';

import { SharedModule } from '../../../shared/shared.module';
import { DatatableComponent } from './components/datatable/datatable.component';
import { ToolbarComponent } from './components/toolbar/toolbar.component';
import { DialogEditComponent } from './components/dialog/dialog-edit/dialog-edit.component';
import { DialogAddComponent } from './components/dialog/dialog-add/dialog-add.component';
import { DialogViewComponent } from './components/dialog/dialog-view/dialog-view.component';


@NgModule({
  declarations: [
    DatatableComponent,
    ToolbarComponent,
    DialogAddComponent,
    DialogEditComponent,
    DialogViewComponent,
  ],
  imports: [
    CommonModule,

    //Angular
    FormsModule,
    SharedModule,

    //PrimeNG
    CardModule,
    ButtonModule,
    ToastModule,
    ToolbarModule,
    FileUpload,
    TableModule,
    TagModule,
    InputIconModule,
    IconFieldModule,
    MultiSelectModule,
    DropdownModule,
    SliderModule,
    ProgressBarModule,
    InputTextModule,
    SelectModule,
    SpeedDialModule,
    AvatarModule,
    AvatarGroupModule,
    DynamicDialogModule,
    Dialog,
    DialogModule,
    MessageModule,
    ReactiveFormsModule,
    InputMaskModule,
    KeyFilterModule,
    ToggleButtonModule,
    FloatLabelModule,
    TooltipModule,
    SplitterModule,
    FieldsetModule,
    ConfirmDialogModule,
    FileUploadModule,
    BadgeModule,
    DatePickerModule,
    DividerModule,
    TextareaModule,
  ],
  exports: [
    DatatableComponent,
    ToolbarComponent,
    DialogAddComponent,
    DialogEditComponent,
    DialogViewComponent,
  ],
  providers: [
    DialogService,
    MessageService,
  ]
})
export class FuecAdministrationModule { }
