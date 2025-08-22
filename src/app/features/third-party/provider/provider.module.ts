import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { ConfirmDialog } from 'primeng/confirmdialog';
import { Button } from 'primeng/button';

import { ThirdPartyModule } from '../shared/third-party.module';
import { ProviderComponent } from './pages/provider.component';
import { ConfirmationService } from 'primeng/api';



@NgModule({
  declarations: [ProviderComponent],
  imports: [
    CommonModule,
    ThirdPartyModule,
    RouterModule.forChild([{
      path: '',
      component: ProviderComponent
    }]),
    ConfirmDialog,
    Button
  ],
  providers: [
    ConfirmationService
  ]
})
export class ProviderModule { }
