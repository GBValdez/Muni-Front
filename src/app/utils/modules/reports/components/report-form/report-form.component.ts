import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { reportDto } from '@reports/interfaces/reports.interface';
import { ReportsService } from '@reports/services/reports.service';
import { formModalDto, infoModalDto } from '@utils/commons.interface';
import { FormCmsComponent } from '@utils/components/form-cms/form-cms.component';
import { OnlyNumberInputDirective } from '@utils/directivas/only-number-input.directive';

@Component({
  selector: 'app-report-form',
  standalone: true,
  imports: [
    FormCmsComponent,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    OnlyNumberInputDirective,
  ],
  templateUrl: './report-form.component.html',
  styleUrl: './report-form.component.scss',
})
export class ReportFormComponent implements OnInit {
  public dataInfo!: formModalDto;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: infoModalDto<reportDto>,
    private fb: FormBuilder,
    private matDialog: MatDialogRef<ReportFormComponent>,
    private svc: ReportsService
  ) {}
  ngOnInit(): void {
    this.dataInfo = {
      title: 'proveedor',
      form: this.fb.group({
        location: ['', [Validators.required, Validators.maxLength(250)]],
        description: ['', [Validators.required, Validators.maxLength(250)]],
        title: ['', [Validators.required, Validators.maxLength(50)]],
        typeId: ['', [Validators.required]],
      }),
      data: this.data.data,
      dialogRef: this.matDialog,
      post: this.svc.post.bind(this.svc),
      put: this.svc.put.bind(this.svc),
    };
  }
}
