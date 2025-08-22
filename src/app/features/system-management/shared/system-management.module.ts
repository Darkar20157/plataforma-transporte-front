import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { SharedModule } from '../../../shared/shared.module';

import { AvatarModule } from 'primeng/avatar';
import { AvatarGroupModule } from 'primeng/avatargroup';
import { BadgeModule } from 'primeng/badge';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { DatePickerModule } from 'primeng/datepicker';
import { DialogModule } from 'primeng/dialog';
import { DividerModule } from 'primeng/divider';
import { DropdownModule } from 'primeng/dropdown';
import { DialogService, DynamicDialogModule } from 'primeng/dynamicdialog';
import { FieldsetModule } from 'primeng/fieldset';
import { FileUploadModule } from 'primeng/fileupload';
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
import { MessageService } from 'primeng/api';
import { PasswordModule } from 'primeng/password';

import { ThirdPartyService } from '../../third-party/shared/services/third-party.service';

import { ToolbarComponent } from './components/toolbar/toolbar.component';
import { DatatableComponent } from './components/datatable/datatable.component';
import { DialogAddComponent } from './components/dialog/dialog-add/dialog-add.component';
import { DialogEditComponent } from './components/dialog/dialog-edit/dialog-edit.component';
import { DialogViewComponent } from './components/dialog/dialog-view/dialog-view.component';



@NgModule({
  declarations: [
    ToolbarComponent,
    DatatableComponent,
    DialogAddComponent,
    DialogEditComponent,
    DialogViewComponent
  ],
  imports: [
    //Angular
    CommonModule,
    FormsModule,
    SharedModule,

    //PrimeNG
    CardModule,
    ButtonModule,
    ToastModule,
    ToolbarModule,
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
    PasswordModule

  ],
  exports: [
    ToolbarComponent,
    DatatableComponent,
    DialogAddComponent,
    DialogEditComponent,
    DialogViewComponent
  ],
  providers: [
    ThirdPartyService,
    DialogService,
    MessageService
  ]
})
export class SystemManagementModule { }
