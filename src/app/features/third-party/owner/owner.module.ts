import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Button } from 'primeng/button';

import { ConfirmationService } from 'primeng/api';

import { OwnerComponent } from './pages/owner.component';
import { ThirdPartyModule } from '../shared/third-party.module';



@NgModule({
  declarations: [OwnerComponent],
  imports: [
    CommonModule,
    ThirdPartyModule,
    RouterModule.forChild([{
      path: '',
      component: OwnerComponent
    }]),
    ConfirmDialog,
    Button
  ],
  providers: [
    ConfirmationService
  ]
})
export class OwnerModule { }
