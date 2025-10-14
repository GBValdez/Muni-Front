import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {
  ApiResponse,
  AuthResponse,
  Budget,
  BudgetItem,
} from './financial.interface';
import { LocalStorageService } from '@utils/local-storage.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FinancialService {
  private url: string = 'http://93.127.139.74:83/api/v1';
  private credentials = {
    userName: 'ciudadana@gmail.com',
    password: 'Guatemala1.',
  };

  constructor(
    private http: HttpClient,
    private localStorage: LocalStorageService
  ) {}
  auth(): Observable<ApiResponse<AuthResponse>> {
    return this.http.post<ApiResponse<AuthResponse>>(
      `${this.url}/Auth`,
      this.credentials
    );
  }

  getBudget(): Observable<ApiResponse<Budget[]>> {
    let currentYear: number = new Date().getFullYear();
    let token: string = this.localStorage.getItem('tokenFinancial')!;
    return this.http.get<ApiResponse<Budget[]>>(
      `${this.url}/Budget?Filters=Period:eq:${currentYear}&PageNumber=1&PageSize=1&IncludeTotal=false`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  }
}
