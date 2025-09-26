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
    return this.http.post(`${this.urlBase}/vote/${id}`, null);
  }

  approve(id: number): Observable<any> {
    return this.http.post(`${this.urlBase}/approve/${id}`, null);
  }

  deleteArchive(id: number): Observable<any> {
    return this.http.post(`${this.urlBase}/delete/${id}`, null);
  }
  decline(id: number, body: declineReportDto): Observable<any> {
    return this.http.post(`${this.urlBase}/decline/${id}`, body);
  }

  getReport<queryParam>(
    opts?: pagOptions<queryParam>
  ): Observable<pagDto<reportDto>> {
    console.log('opts', this.urlBase);
    const PARAMS = this.fixedQueryParams<queryParam>(opts);
    return this.http.get<pagDto<reportDto>>(`${this.urlBase}/getReportsValid`, {
      params: PARAMS,
    });
  }
}
