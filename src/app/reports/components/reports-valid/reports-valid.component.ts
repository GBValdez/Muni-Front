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
import { ReportsDeclineFormComponent } from '../reports-decline-form/reports-decline-form.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-reports-home',
  standalone: true,
  imports: [HomeCmsComponent, MatButtonModule, MatIconModule],
  templateUrl: './reports-valid.component.html',
  styleUrl: './reports-valid.component.scss',
})
export class ReportsValidComponent implements OnInit {
  @ViewChild(HomeCmsComponent) homeCms!: HomeCmsComponent;
  constructor(private svc: ReportsService, private matDialog: MatDialog) {}
  homeSvc!: homeSvc;
  ngOnInit(): void {
    this.homeSvc = {
      title: 'Validar reportes',
      get: this.svc.getReport.bind(this.svc),
      delete: this.svc.delete.bind(this.svc),
      formComponent: ReportsDeclineFormComponent,
      showDelete: false,
      showEdit: false,
      showCreate: false,
      submenu: [
        {
          text: 'Aprobar',
          icon: 'check',
          click: async (item: any) => {
            const res = await Swal.fire({
              title: '¿Deseas aprobar este reporte?',
              icon: 'question',
              showConfirmButton: true,
              showCancelButton: true,
              confirmButtonText: 'Si',
              cancelButtonText: 'No',
            });
            if (res.isConfirmed) {
              const REASON: declineReportDto = {
                accepted: true,
                reasonForRejection: '',
              };
              this.svc.request(item.id, REASON).subscribe(async (res) => {
                await Swal.fire('Se aprobó con éxito');
                this.homeCms.getData(
                  this.homeCms.pageNumber,
                  this.homeCms.pageSize
                );
              });
            }
          },
        },
        {
          text: 'Rechazar',
          icon: 'cancel',
          click: (item: any) => {
            this.matDialog
              .open(ReportsDeclineFormComponent, {
                data: item,
                width: '60%',
                minWidth: '280px',
              })
              .afterClosed()
              .subscribe((data) => {
                if (data.change) {
                  this.homeCms.getData(
                    this.homeCms.pageNumber,
                    this.homeCms.pageSize
                  );
                }
              });
          },
        },
      ],
    };
  }
}
