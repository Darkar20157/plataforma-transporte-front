import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiService } from '../../../core/services/api.service';
import { Response } from '../../../shared/models/response.interface';
import { Page } from '../../../shared/models/page.interface';
import { Contract } from './interfaces/contract.interface';

@Injectable({
  providedIn: 'root'
})
export class ContractService {

  constructor(private api: ApiService) { }

  getAll(page: number, size: number, search: string): Observable<Response<Page<Contract>>> {
    return this.api.get<Response<Page<Contract>>>(`contract?page=${page}&size=${size}&search=${search}`);
  }

  getById(id: number): Observable<Response<Contract>> {
    return this.api.get<Response<Contract>>(`contract/${id}`);
  }
  
  getList(): Observable<Response<Contract[]>> {
    return this.api.get<Response<Contract[]>>(`contract/getList`);
  }

  save(contract: Contract): Observable<Response<Contract>> {
    return this.api.post<Response<Contract>>(`contract`, contract);
  }

  update(contractId: number, contract: Contract): Observable<Response<Contract>> {
    return this.api.put<Response<Contract>>(`contract/${contractId}`, contract);
  }

  delete(contractId: number): Observable<Response<{ message: string, contractId: number }>> {
    return this.api.delete<Response<{ message: string, contractId: number }>>(`contract/${contractId}`);
  }
}
