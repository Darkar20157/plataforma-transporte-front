import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


import { ToolbarModule } from 'primeng/toolbar';
import { ButtonModule } from 'primeng/button';
import { SplitButton } from 'primeng/splitbutton';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { DialogService } from 'primeng/dynamicdialog';
import { MessageService } from 'primeng/api';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { PaginatorModule } from 'primeng/paginator';
import { StepperModule } from 'primeng/stepper';
import { DialogModule } from 'primeng/dialog';
import { FloatLabelModule } from 'primeng/floatlabel';
import { TooltipModule } from 'primeng/tooltip';
import { SelectModule } from 'primeng/select';
import { KeyFilterModule } from 'primeng/keyfilter';
import { InputMaskModule } from 'primeng/inputmask';
import { DatePickerModule } from 'primeng/datepicker';
import { MultiSelectModule } from 'primeng/multiselect';
import { ImageModule } from 'primeng/image';
import { TabsModule } from 'primeng/tabs';
import { ProgressBarModule } from 'primeng/progressbar';



import { SharedModule } from "../../../shared/shared.module";
import { ToolbarComponent } from './components/toolbar/toolbar.component';
import { DialogAddStepperComponent } from './components/dialog-add-stepper/dialog-add-stepper.component';
import { CardListComponent } from './components/card-list/card-list.component';
import { DialogEditStepperComponent } from './components/dialog-edit-stepper/dialog-edit-stepper.component';
import { MessageModule } from 'primeng/message';
import { ToggleButton } from 'primeng/togglebutton';
import { ToastModule } from 'primeng/toast';
import { DialogDocumentComponent } from './components/dialog-document/dialog-document.component';

@NgModule({
  declarations: [
    ToolbarComponent,
    CardListComponent,
    DialogAddStepperComponent,
    DialogEditStepperComponent,
    DialogDocumentComponent,
  ],
  imports: [
    CommonModule,
    ToolbarModule,
    ButtonModule,
    SplitButton,
    InputTextModule,
    IconFieldModule,
    InputIconModule,
    SharedModule,
    CardModule,
    TagModule,
    PaginatorModule,
    StepperModule,
    DialogModule,
    ReactiveFormsModule,
    FloatLabelModule,
    TooltipModule,
    MessageModule,
    ToggleButton,
    SelectModule,
    KeyFilterModule,
    InputMaskModule,
    DatePickerModule,
    MultiSelectModule,
    ToastModule,
    FormsModule,
    ImageModule,
    TabsModule,
    ProgressBarModule
    
],
  exports: [
    ToolbarComponent,
    CardListComponent,
    DialogAddStepperComponent,
    DialogEditStepperComponent,
    DialogDocumentComponent,
  ],
  providers: [
    DialogService,
    MessageService
  ]
})
export class VehicleFleetAdministrationModule {}
