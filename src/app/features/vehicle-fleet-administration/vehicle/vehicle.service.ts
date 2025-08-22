import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiService } from '../../../core/services/api.service';
import { Response } from '../../../shared/models/response.interface';
import { Vehicle } from './interfaces/vehicle.interfaces';
import { Page } from '../../../shared/models/page.interface';

@Injectable({
  providedIn: 'root'
})
export class VehicleService {

  constructor(private api: ApiService) { }

  getAll(page: number, size: number, search: string): Observable<Response<Page<Vehicle>>> {
    return this.api.get<Response<Page<Vehicle>>>(`vehicle?page=${page}&size=${size}&search=${search}`);
  }

  getById(id: number): Observable<Response<Vehicle>> {
    return this.api.get<Response<Vehicle>>(`vehicle/${id}`);
  }

  getList(): Observable<Response<Vehicle[]>> {
    return this.api.get<Response<Vehicle[]>>(`vehicle/getList`);
  }

  save(vehicle: Vehicle): Observable<Response<Vehicle>> {
    return this.api.post<Response<Vehicle>>(`vehicle`, vehicle);
  }

  update(vehicleId: number, vehicle: Vehicle): Observable<Response<Vehicle>> {
    return this.api.put<Response<Vehicle>>(`vehicle/${vehicleId}`, vehicle);
  }

  delete(vehicleId: number): Observable<Response<{ message: string, vehicleId: number }>> {
    return this.api.delete<Response<{ message: string, vehicleId: number }>>(`vehicle/${vehicleId}`);
  }

  upload(vehicleId: number, formData: FormData): Observable<Response<{ message: string }>> {
    return this.api.post<Response<any>>(`vehicle/${vehicleId}/documents`, formData);
  }

  deleteFile(documentId: number): Observable<Response<{message: string}>> {
    return this.api.delete<Response<any>>(`vehicle/${documentId}/documents`);
  }
}
