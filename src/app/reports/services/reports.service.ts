import { Injectable } from '@angular/core';
import { CommonsSvcService } from '@utils/commons-svc.service';
import { reportDto, reportDtoCreation } from '../interfaces/reports.interface';
import { HttpClient } from '@angular/common/http';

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
}
