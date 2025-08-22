import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClientComponent } from './pages/client.component';
import { ThirdPartyModule } from '../shared/third-party.module';
import { RouterModule } from '@angular/router';
import { ConfirmDialog } from "primeng/confirmdialog";
import { Button } from "primeng/button";
import { ConfirmationService } from 'primeng/api';


@NgModule({
  declarations: [ClientComponent],
  imports: [
    CommonModule,
    ThirdPartyModule,
    RouterModule.forChild([{
      path: '',
      component: ClientComponent
    }]),
    ConfirmDialog,
    Button
  ],
  providers: [
    ConfirmationService
  ]
})
export class ClientModule { }
