import { Component, OnInit, viewChild, ViewChild } from '@angular/core';
import { ReportsService } from '@reports/services/reports.service';
import { homeSvc } from '@utils/commons.interface';
import { HomeCmsComponent } from '@utils/components/home-cms/home-cms.component';
import { ReportsFormComponent } from '../reports-form/reports-form.component';
import Swal from 'sweetalert2';
import { reportDto } from '@reports/interfaces/reports.interface';

@Component({
  selector: 'app-reports-home',
  standalone: true,
  imports: [HomeCmsComponent],
  templateUrl: './reports-home.component.html',
  styleUrl: './reports-home.component.scss',
})
export class ReportsHomeComponent implements OnInit {
  @ViewChild(HomeCmsComponent) homeCms!: HomeCmsComponent;
  constructor(private svc: ReportsService) {}
  homeSvc!: homeSvc;
  ngOnInit(): void {
    this.homeSvc = {
      title: 'Reportes',
      get: this.svc.get.bind(this.svc),
      delete: this.svc.delete.bind(this.svc),
      formComponent: ReportsFormComponent,
      submenu: [
        {
          text: 'Votar',
          click: async (vote: reportDto) => {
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
              this.svc.vote(vote.id!).subscribe((res) => {
                Swal.fire({
                  icon: 'success',
                  text: 'Has votado con exito',
                });
                this.homeCms.getData(
                  this.homeCms.pageNumber,
                  this.homeCms.pageSize
                );
              });
            }
          },
          icon: 'shopping_cart',
        },
      ],
      showDelete: false,
      showEdit: false,
    };
  }
}
