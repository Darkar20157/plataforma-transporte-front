import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiService } from '../../../core/services/api.service';
import { Response } from '../../../shared/models/response.interface';
import { Page } from '../../../shared/models/page.interface';
import { Fuec } from './interfaces/fuec.interface';

@Injectable({
  providedIn: 'root'
})
export class FuecService {

  constructor(private api: ApiService) { }

  getAll(page: number, size: number, search: string): Observable<Response<Page<Fuec>>> {
    return this.api.get<Response<Page<Fuec>>>(`fuec?page=${page}&size=${size}&search=${search}`);
  }

  getById(id: number): Observable<Response<Fuec>> {
    return this.api.get<Response<Fuec>>(`fuec/${id}`);
  }

  save(fuec: Fuec): Observable<Response<Fuec>> {
    return this.api.post<Response<Fuec>>(`fuec`, fuec);
  }

  update(fuecId: number, fuec: Fuec): Observable<Response<Fuec>> {
    return this.api.put<Response<Fuec>>(`fuec/${fuecId}`, fuec);
  }

  delete(fuecId: number): Observable<Response<{ message: string, fuecId: number }>> {
    return this.api.delete<Response<{ message: string, fuecId: number }>>(`fuec/${fuecId}`);
  }

  download(fuecId: number): Observable<Blob> {
    return this.api.get<Blob>(`fuec/download-document/${fuecId}`, { responseType: 'blob' as 'json' });

  }
}
