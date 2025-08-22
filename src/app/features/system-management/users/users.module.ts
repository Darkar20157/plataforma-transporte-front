import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThirdPartyModule } from '../../third-party/shared/third-party.module';
import { RouterModule } from '@angular/router';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Button } from 'primeng/button';
import { UsersComponent } from './pages/users.component';
import { ConfirmationService } from 'primeng/api';
import { SystemManagementModule } from '../shared/system-management.module';



@NgModule({
  declarations: [
    UsersComponent
  ],
  imports: [
    CommonModule,
    SystemManagementModule,
    RouterModule.forChild([{
      path: '',
      component: UsersComponent
    }]),
    ConfirmDialog,
    Button
  ],
  providers: [
    ConfirmationService
  ]
})
export class UsersModule { }
