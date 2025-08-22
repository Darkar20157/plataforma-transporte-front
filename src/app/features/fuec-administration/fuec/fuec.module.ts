import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Button } from 'primeng/button';

import { FuecAdministrationModule } from '../shared/fuec-administration.module';
import { FuecComponent } from './page/fuec.component';
import { ConfirmationService } from 'primeng/api';



@NgModule({
  declarations: [
    FuecComponent
  ],
  imports: [
    CommonModule,
    FuecAdministrationModule,
    RouterModule.forChild([
      {
        path: '',
        component: FuecComponent
      }
    ]),
    ConfirmDialog,
    Button
  ],
  providers: [
    ConfirmationService
  ],
})
export class FuecModule { }
