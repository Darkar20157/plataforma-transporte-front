import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Response } from '../../../../shared/models/response.interface';
import { ApiService } from '../../../../core/services/api.service';
import { ThirdParty } from '../../interfaces/third-party.interfaces';

@Injectable({
  providedIn: 'root'
})
export class ThirdPartyService {

  constructor(private api: ApiService) { }

  getByDocument(typeDocument: string, documentNro: string): Observable<Response<ThirdParty>> {
    return this.api.get<Response<ThirdParty>>(`third-party/getByDocumentNro?typeDocument=${typeDocument}&documentNro=${documentNro}`);
  }

  getByEmail(email: string): Observable<Response<ThirdParty>> {
    return this.api.get<Response<ThirdParty>>(`third-party/getByEmail?email=${email}`);
  }

  upload(thirdPartyId: number, file: FormData) {
    return this.api.post<Response<any>>(`third-party/${thirdPartyId}/documents`, file);
  }

  getList(typeThirdParty: string, category: string): Observable<Response<ThirdParty[]>> {
    return this.api.get<Response<ThirdParty[]>>(`third-party/getList?typeThirdParty=${typeThirdParty}&category=${category}`);
  }
}
