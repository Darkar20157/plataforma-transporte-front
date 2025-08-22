import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiService } from '../../../core/services/api.service';
import { Response } from '../../../shared/models/response.interface';
import { Page } from '../../../shared/models/page.interface';
import { Provider } from './interfaces/provider.interface';

@Injectable({
  providedIn: 'root'
})
export class ProviderService {

  constructor(private api: ApiService) { }

  getAll(page: number, size: number, search: string): Observable<Response<Page<Provider>>> {
    return this.api.get<Response<Page<Provider>>>(`provider?page=${page}&size=${size}&search=${search}`);
  }

  getById(id: number): Observable<Response<Provider>> {
    return this.api.get<Response<Provider>>(`provider/${id}`);
  }

  save(provider: Provider): Observable<Response<Provider>> {
    return this.api.post<Response<Provider>>(`provider`, provider);
  }

  update(clientId: number, provider: Provider): Observable<Response<Provider>> {
    return this.api.put<Response<Provider>>(`provider/${clientId}`, provider);
  }

  delete(clientId: number): Observable<Response<{ message: string, clientId: number }>> {
    return this.api.delete<Response<{ message: string, clientId: number }>>(`provider/${clientId}`);
  }
}
