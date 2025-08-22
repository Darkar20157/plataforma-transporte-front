import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ConfirmationService, MessageService } from 'primeng/api';

import { AuthService } from '../services/auth.service';
import { LoginRequest } from '../interfaces/LoginRequest';
import { LoginResponse } from '../interfaces/LoginResponse';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  username = '';
  password = '';
  rememberMe = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
  ) { }

  onSubmit() {
    const loginData: LoginRequest = {
      username: this.username.trim(),
      password_hash: this.password,
    };

    this.authService.login(loginData).subscribe({
      next: (res: LoginResponse) => {
        if (res.token) {
          if (res.payload.role === 'ADMIN') {
            this.router.navigate(['/system-management/users']);
          } else {
            this.router.navigate(['/third-party/clients']);
          }
        }
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error', summary: 'El inicio de sesión ha fallado', detail: "Error: " + err.error?.payload.message
        })
      },
    });
  }
}
