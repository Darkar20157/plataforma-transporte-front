import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Response } from '../../../shared/models/response.interface';
import { ApiService } from '../../../core/services/api.service';
import { Page } from '../../../shared/models/page.interface';
import { Administrative } from './interfaces/administrative.interface';

@Injectable({
  providedIn: 'root'
})
export class AdministrativeService {

  constructor(private api: ApiService) { }

  getAll(page:number, size:number, search: string): Observable<Response<Page<Administrative>>> {
    return this.api.get<Response<Page<Administrative>>>(`administrative?page=${page}&size=${size}&search=${search}`);
  }

  getById(id: number): Observable<Response<Administrative>> {
    return this.api.get<Response<Administrative>>(`administrative/${id}`);
  }

  save(administrative: Administrative): Observable<Response<Administrative>> {
    return this.api.post<Response<Administrative>>(`administrative`, administrative);
  }

  update(administrativeId: number, administrative: Administrative) : Observable<Response<Administrative>> {
    return this.api.put<Response<Administrative>>(`administrative/${administrativeId}`, administrative);
  }
  
  delete(administrativeId: number) : Observable<Response<{message: string, administrativeId: number}>> {
    return this.api.delete<Response<{message: string, administrativeId: number}>>(`administrative/${administrativeId}`);
  }
}
