import { Injectable } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { Observable } from 'rxjs';

import { Response } from '../../../shared/models/response.interface';
import { Page } from '../../../shared/models/page.interface';
import { Client } from './interfaces/client.interface';

@Injectable({
  providedIn: 'root'
})
export class ClientService {

  constructor(private api: ApiService) { }

  getAll(page:number, size:number, search: string): Observable<Response<Page<Client>>> {
    return this.api.get<Response<Page<Client>>>(`client?page=${page}&size=${size}&search=${search}`);
  }

  getById(id: number): Observable<Response<Client>> {
    return this.api.get<Response<Client>>(`client/${id}`);
  }

  save(client: Client): Observable<Response<Client>> {
    return this.api.post<Response<Client>>(`client`, client);
  }

  update(clientId: number, client: Client) : Observable<Response<Client>> {
    return this.api.put<Response<Client>>(`client/${clientId}`, client);
  }
  
  delete(clientId: number) : Observable<Response<{message: string, clientId: number}>> {
    return this.api.delete<Response<{message: string, clientId: number}>>(`client/${clientId}`);
  }
}
