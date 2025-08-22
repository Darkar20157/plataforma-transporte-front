import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DriverComponent } from './pages/driver.component';
import { RouterModule } from '@angular/router';
import { ConfirmationService } from 'primeng/api';
import { Button } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { OwnerComponent } from '../owner/pages/owner.component';
import { ThirdPartyModule } from '../shared/third-party.module';



@NgModule({
  declarations: [DriverComponent],
  imports: [
    CommonModule,
    ThirdPartyModule,
    RouterModule.forChild([{
      path: '',
      component: DriverComponent
    }]),
    ConfirmDialog,
    Button
  ],
  providers: [
    ConfirmationService
  ]
})
export class DriverModule { }
