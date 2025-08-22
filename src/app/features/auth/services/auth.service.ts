import { Injectable } from '@angular/core';
import { LoginRequest } from '../interfaces/LoginRequest';
import { ApiService } from '../../../core/services/api.service';
import { Observable, tap } from 'rxjs';
import { LoginResponse } from '../interfaces/LoginResponse';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private api: ApiService) { }


  login(loginRequest: LoginRequest): Observable<LoginResponse> {
    return this.api.post<LoginResponse>(`auth/login`, loginRequest).pipe(
      tap((response) => {
        localStorage.setItem('access_token', response.token);
        localStorage.setItem('user', JSON.stringify(response.payload));
      })
    );
  }

  getUser(): any | null {
    const userStr = localStorage.getItem('user') || sessionStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  getUserRole(): string | null {
    return this.getUser()?.role ?? null;
  }

  logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
  }

  getToken(): string | null {
    return localStorage.getItem('access_token');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}
