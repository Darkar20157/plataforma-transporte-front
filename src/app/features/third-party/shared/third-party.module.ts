import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

//PrimeNG Modules
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { FileUpload } from 'primeng/fileupload';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { InputIconModule } from 'primeng/inputicon';
import { IconFieldModule } from 'primeng/iconfield';
import { MultiSelectModule } from 'primeng/multiselect';
import { DropdownModule } from 'primeng/dropdown';
import { SliderModule } from 'primeng/slider';
import { ProgressBarModule } from 'primeng/progressbar';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { SpeedDialModule } from 'primeng/speeddial';
import { AvatarModule } from 'primeng/avatar';
import { AvatarGroupModule } from 'primeng/avatargroup';
import { Dialog, DialogModule } from 'primeng/dialog';
import { DialogService, DynamicDialogModule } from 'primeng/dynamicdialog';
import { MessageModule } from 'primeng/message';
import { InputMaskModule } from 'primeng/inputmask';
import { KeyFilterModule } from 'primeng/keyfilter';
import { ToggleButtonModule } from 'primeng/togglebutton';
import { FloatLabelModule } from 'primeng/floatlabel';
import { TooltipModule } from 'primeng/tooltip';
import { SplitterModule } from 'primeng/splitter';
import { FieldsetModule } from 'primeng/fieldset';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { FileUploadModule } from 'primeng/fileupload';
import { BadgeModule } from 'primeng/badge';
import { DatePickerModule } from 'primeng/datepicker';
import { DividerModule } from 'primeng/divider';



import { MessageService } from 'primeng/api';


import { ThirdPartyService } from './services/third-party.service';
import { DatatableComponent } from './components/datatable/datatable.component';
import { ToolbarComponent } from './components/toolbar/toolbar.component';
import { DialogEditComponent } from './components/dialog/dialog-edit/dialog-edit.component';
import { DialogAddComponent } from './components/dialog/dialog-add/dialog-add.component';
import { DialogViewComponent } from './components/dialog/dialog-view/dialog-view.component';
import { DialogDocumentComponent } from './components/dialog/dialog-document/dialog-document.component';
import { SharedModule } from '../../../shared/shared.module';


@NgModule({
  declarations: [
    DatatableComponent,
    ToolbarComponent,
    DialogEditComponent,
    DialogAddComponent,
    DialogViewComponent,
    DialogDocumentComponent,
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

  ],
  exports: [
    ToolbarComponent,
    DatatableComponent,
    DialogEditComponent,
    DialogAddComponent,
    DialogViewComponent,
    DialogDocumentComponent
  ],
  providers: [
    ThirdPartyService,
    DialogService,
    MessageService
  ]
})
export class ThirdPartyModule { }
