import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

import { ConfirmDialog } from 'primeng/confirmdialog';
import { Button } from 'primeng/button';
import { ConfirmationService } from 'primeng/api';

import { ThirdPartyModule } from '../shared/third-party.module';
import { AdministrativeComponent } from './pages/administrative.component';



@NgModule({
  declarations: [
    AdministrativeComponent
  ],
  imports: [
    CommonModule,
    ThirdPartyModule,
    RouterModule.forChild([{
      path: '',
      component: AdministrativeComponent
    }]),
    ConfirmDialog,
    Button
  ],
  providers: [
    ConfirmationService
  ]
})
export class AdministrativeModule { }
