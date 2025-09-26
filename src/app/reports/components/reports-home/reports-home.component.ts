import { Component, OnInit } from '@angular/core';
import { ReportsService } from '@reports/services/reports.service';
import { homeSvc } from '@utils/commons.interface';
import { HomeCmsComponent } from '@utils/components/home-cms/home-cms.component';
import { ReportsFormComponent } from '../reports-form/reports-form.component';

@Component({
  selector: 'app-reports-home',
  standalone: true,
  imports: [HomeCmsComponent],
  templateUrl: './reports-home.component.html',
  styleUrl: './reports-home.component.scss',
})
export class ReportsHomeComponent implements OnInit {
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
          text: 'Editar estaciones',
          click: '/session/station-home',
          icon: 'edit_location',
        },
        {
          text: 'Editar productos',
          click: '/session/provider-home/product',
          icon: 'shopping_cart',
        },
      ],
    };
  }
}
