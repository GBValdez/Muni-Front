import { Injectable } from '@angular/core';
import { CommonsSvcService } from '@utils/commons-svc.service';
import { reportDto, reportDtoCreation } from '../interfaces/reports.interface';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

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
}
