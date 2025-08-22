import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Response } from '../../../shared/models/response.interface';
import { Page } from '../../../shared/models/page.interface';
import { ApiService } from '../../../core/services/api.service';
import { Driver } from './interfaces/driver.interfaces';

@Injectable({
  providedIn: 'root'
})
export class DriverService {

  constructor(private api: ApiService) { }

  getAll(page: number, size: number, search: string): Observable<Response<Page<Driver>>> {
    return this.api.get<Response<Page<Driver>>>(`driver?page=${page}&size=${size}&search=${search}`);
  }

  getById(id: number): Observable<Response<Driver>> {
    return this.api.get<Response<Driver>>(`driver/${id}`);
  }

  save(driver: Driver): Observable<Response<Driver>> {
    return this.api.post<Response<Driver>>(`driver`, driver);
  }

  update(driverId: number, driver: Driver): Observable<Response<Driver>> {
    return this.api.put<Response<Driver>>(`driver/${driverId}`, driver);
  }

  delete(driverId: number): Observable<Response<{ message: string, driverId: number }>> {
    return this.api.delete<Response<{ message: string, driverId: number }>>(`driver/${driverId}`);
  }
}
