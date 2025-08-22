import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { DividerModule } from 'primeng/divider';
import { ImageModule } from 'primeng/image';
import { CheckboxModule } from 'primeng/checkbox';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { ConfirmationService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';



import { LoginComponent } from './pages/login.component';
import { RouterModule } from '@angular/router';



@NgModule({
  declarations: [LoginComponent],
  imports: [
    CommonModule,
    RouterModule.forChild([{
      path: '',
      component: LoginComponent
    }]),
    FormsModule,
    FloatLabelModule,
    InputTextModule,
    PasswordModule,
    DividerModule,
    ImageModule,
    CheckboxModule,
    IconFieldModule,
    InputIconModule,
    ConfirmDialog,
    ToastModule

  ],
  exports: [LoginComponent],
  providers: [ConfirmationService]
})
export class AuthModule { }
