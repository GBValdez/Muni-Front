import { Component, Inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import {
  declineReportDto,
  reportDto,
} from '@reports/interfaces/reports.interface';
import { ReportsService } from '@reports/services/reports.service';
import {
  catalogueInterface,
  formModalDto,
  infoModalDto,
} from '@utils/commons.interface';
import { FormCmsComponent } from '@utils/components/form-cms/form-cms.component';
import { OnlyNumberInputDirective } from '@utils/directivas/only-number-input.directive';
import { CatalogueService } from '@utils/modules/catalogues/services/catalogue.service';
import { ReportsFormComponent } from '../reports-form/reports-form.component';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-report-form',
  standalone: true,
  imports: [
    FormCmsComponent,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    MatSelectModule,
    MatDialogModule,
    MatCardModule,
    MatButtonModule,
  ],
  templateUrl: './reports-decline-form.component.html',
  styleUrl: './reports-decline-form.component.scss',
})
export class ReportsDeclineFormComponent implements OnInit {
  public form!: FormGroup;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: reportDto,
    private fb: FormBuilder,
    private matDialog: MatDialogRef<ReportsFormComponent>,
    private svc: ReportsService
  ) {}
  ngOnInit(): void {
    this.form = this.fb.group({
      reasonForRejection: [
        '',
        [Validators.required, Validators.maxLength(300)],
      ],
    });
  }
  cleanForm() {
    this.form.patchValue({
      reasonForRejection: '',
    });
  }
  async onSubmit() {
    if (this.form.valid) {
      const res = await Swal.fire({
        title: '¿Deseas aprobar este reporte?',
        icon: 'question',
        showConfirmButton: true,
        showCancelButton: true,
        confirmButtonText: 'Si',
        cancelButtonText: 'No',
      });
      if (res.isConfirmed) {
        const DECLINE_DATA: declineReportDto = this.form.value;
        DECLINE_DATA.accepted = false;
        this.svc.request(this.data.id!, DECLINE_DATA).subscribe((res) => {
          Swal.fire('El reporte fue rechazado con exito');
          this.matDialog.close({ change: true });
        });
      }
    }
  }
}
