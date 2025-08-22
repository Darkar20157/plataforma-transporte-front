import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { User } from '../interfaces/user.interface';
import { Response } from '../../../shared/models/response.interface';
import { Page } from '../../../shared/models/page.interface';
import { ApiService } from '../../../core/services/api.service';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  constructor(private api: ApiService) { }

  getAll(page: number, size: number, search: string): Observable<Response<Page<User>>> {
    return this.api.get<Response<Page<User>>>(`user?page=${page}&size=${size}&search=${search}`);
  }

  getById(id: number): Observable<Response<User>> {
    return this.api.get<Response<User>>(`user/${id}`);
  }

  save(user: User): Observable<Response<User>> {
    return this.api.post<Response<User>>(`user`, user);
  }

  update(userId: number, user: User): Observable<Response<User>> {
    return this.api.put<Response<User>>(`user/${userId}`, user);
  }

  delete(userId: number): Observable<Response<{ message: string, userId: number }>> {
    return this.api.delete<Response<{ message: string, userId: number }>>(`user/${userId}`);
  }
}
