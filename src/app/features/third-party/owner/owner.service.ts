import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Response } from '../../../shared/models/response.interface';
import { Page } from '../../../shared/models/page.interface';
import { ApiService } from '../../../core/services/api.service';
import { Owner } from '../owner/interfaces/owner.interface';

@Injectable({
  providedIn: 'root'
})
export class OwnerService {
  constructor(private api: ApiService) { }

  getAll(page: number, size: number, search: string): Observable<Response<Page<Owner>>> {
    return this.api.get<Response<Page<Owner>>>(`owner?page=${page}&size=${size}&search=${search}`);
  }

  getById(id: number): Observable<Response<Owner>> {
    return this.api.get<Response<Owner>>(`owner/${id}`);
  }

  save(owner: Owner): Observable<Response<Owner>> {
    return this.api.post<Response<Owner>>(`owner`, owner);
  }

  update(ownerId: number, owner: Owner): Observable<Response<Owner>> {
    return this.api.put<Response<Owner>>(`owner/${ownerId}`, owner);
  }

  delete(ownerId: number): Observable<Response<{ message: string, ownerId: number }>> {
    return this.api.delete<Response<{ message: string, ownerId: number }>>(`owner/${ownerId}`);
  }
}
