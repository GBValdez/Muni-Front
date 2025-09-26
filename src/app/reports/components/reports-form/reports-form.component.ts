import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { reportDto } from '@reports/interfaces/reports.interface';
import { ReportsService } from '@reports/services/reports.service';
import {
  catalogueInterface,
  formModalDto,
  infoModalDto,
} from '@utils/commons.interface';
import { FormCmsComponent } from '@utils/components/form-cms/form-cms.component';
import { OnlyNumberInputDirective } from '@utils/directivas/only-number-input.directive';
import { CatalogueService } from '@utils/modules/catalogues/services/catalogue.service';

@Component({
  selector: 'app-report-form',
  standalone: true,
  imports: [
    FormCmsComponent,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    MatSelectModule,
  ],
  templateUrl: './reports-form.component.html',
  styleUrl: './reports-form.component.scss',
})
export class ReportsFormComponent implements OnInit {
  public dataInfo!: formModalDto;
  public types: catalogueInterface[] = [];
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: infoModalDto<reportDto>,
    private fb: FormBuilder,
    private matDialog: MatDialogRef<ReportsFormComponent>,
    private svc: ReportsService,
    private catalogueSvc: CatalogueService
  ) {}
  ngOnInit(): void {
    this.catalogueSvc.get('type', 100, 0, undefined, true).subscribe((data) => {
      this.types = data.items;
      this.dataInfo = {
        title: 'Reporte',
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
    });
  }
}
