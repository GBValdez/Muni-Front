import { Injectable } from '@angular/core';
import { CommonsSvcService } from '@utils/commons-svc.service';
import {
  declineReportDto,
  reportDto,
  reportDtoCreation,
} from '../interfaces/reports.interface';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { pagDto, pagOptions } from '@utils/commons.interface';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root',
})
export class ReportsService extends CommonsSvcService<
  reportDto,
  reportDtoCreation
> {
  constructor(http: HttpClient) {
    super(http);
    this.url = 'reports';
  }

  vote(id: number): Observable<any> {
    const BODY = { Id: id };
    return this.http.post(`${environment.api}/votes`, BODY);
  }

  request(id: number, reason: declineReportDto): Observable<any> {
    return this.http.post(`${this.urlBase}/request/${id}`, reason);
  }

  getReport<queryParam>(
    opts?: pagOptions<queryParam>
  ): Observable<pagDto<reportDto>> {
    console.log('opts', this.urlBase);
    const PARAMS = this.fixedQueryParams<queryParam>(opts);
    return this.http.get<pagDto<reportDto>>(`${this.urlBase}/unvalidation`, {
      params: PARAMS,
    });
  }
}
