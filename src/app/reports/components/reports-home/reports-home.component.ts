import { Component, OnInit, viewChild, ViewChild } from '@angular/core';
import { ReportsService } from '@reports/services/reports.service';
import { homeSvc } from '@utils/commons.interface';
import { HomeCmsComponent } from '@utils/components/home-cms/home-cms.component';
import { ReportsFormComponent } from '../reports-form/reports-form.component';
import Swal from 'sweetalert2';
import {
  declineReportDto,
  reportDto,
} from '@reports/interfaces/reports.interface';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '@utils/modules/auth/services/auth.service';
import { FinancialService } from 'src/app/financial/financial.service';
import { LocalStorageService } from '@utils/local-storage.service';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-reports-home',
  standalone: true,
  imports: [HomeCmsComponent, MatButtonModule, MatIconModule, MatCardModule],
  templateUrl: './reports-home.component.html',
  styleUrl: './reports-home.component.scss',
})
export class ReportsHomeComponent implements OnInit {
  @ViewChild(HomeCmsComponent) homeCms!: HomeCmsComponent;
  constructor(
    private svc: ReportsService,
    private authSvc: AuthService,
    private financialSvc: FinancialService,
    private localStorage: LocalStorageService
  ) {}
  homeSvc!: homeSvc;
  available: number = 0;
  spent: number = 0;

  getFinancialData() {
    this.financialSvc.getBudget().subscribe((data) => {
      if (data.success) {
        this.available = data.data[0].availableAmount;
        this.spent = data.data[0].committedAmount;
      }
    });
  }
  ngOnInit(): void {
    if (!this.localStorage.hasItem('tokenFinancial')) {
      this.financialSvc.auth().subscribe((t) => {
        if (t.success) {
          this.localStorage.setItem('tokenFinancial', t.data.token, 0.2);
          this.getFinancialData();
        } else {
          this.localStorage.removeItem('tokenFinancial');
        }
      });
    } else {
      this.getFinancialData();
    }

    this.homeSvc = {
      title: 'Reportes',
      get: this.svc.get.bind(this.svc),
      delete: this.svc.delete.bind(this.svc),
      formComponent: ReportsFormComponent,
      showDelete: false,
      showEdit: false,
      submenu: [
        {
          text: 'Eliminar',
          click: async (item: reportDto) => {
            const res = await Swal.fire({
              title: '¿Te gustaría archivar este reporte?',
              icon: 'question',
              showConfirmButton: true,
              showCancelButton: true,
              confirmButtonText: 'Si',
              cancelButtonText: 'No',
            });
            if (res.isConfirmed) {
              this.svc.delete(item.id!).subscribe(async (res) => {
                await Swal.fire('Se archivo el archivo');
                this.homeCms.getData(
                  this.homeCms.pageNumber,
                  this.homeCms.pageSize
                );
              });
            }
          },
          icon: 'archive',
          show: (item: reportDto) => {
            return item.userCreate.userName == this.authSvc.getAuth()?.userName;
          },
        },
      ],
    };
  }

  async vote(vote: reportDto) {
    const res = await Swal.fire({
      title: vote.voteMe
        ? '¿Te gustaría anular el voto para este reporte?'
        : '¿Te gustaría votar por este reporte?',
      icon: 'question',
      showConfirmButton: true,
      showCancelButton: true,
      confirmButtonText: 'Si',
      cancelButtonText: 'No',
    });
    if (res.isConfirmed) {
      this.svc.vote(vote.id!).subscribe(async (res) => {
        await Swal.fire({
          icon: 'success',
          text: 'Has votado con exito',
        });
        this.homeCms.getData(this.homeCms.pageNumber, this.homeCms.pageSize);
      });
    }
  }
}
