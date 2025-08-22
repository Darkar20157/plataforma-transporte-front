import { Component, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { ConfirmDialog } from 'primeng/confirmdialog';
import { Button } from 'primeng/button';
import { ConfirmationService } from 'primeng/api';

import { ContractComponent } from './page/contract.component';
import { FuecAdministrationModule } from '../shared/fuec-administration.module';



@NgModule({
  declarations: [
    ContractComponent
  ],
  imports: [
    CommonModule,
    FuecAdministrationModule,
    RouterModule.forChild([{
      path: '',
      component: ContractComponent
    }]),
    ConfirmDialog,
    Button
  ],
  providers: [
    ConfirmationService
  ]
})
export class ContractModule { }
