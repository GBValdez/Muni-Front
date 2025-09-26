import { Observable } from 'rxjs';
import { FormGroup } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { sideMenuInterface } from './side-menu/side-menu.interface';
import { ActivatedRoute } from '@angular/router';
import { CatalogueFormComponent } from './modules/catalogues/catalogue-form/catalogue-form.component';

export interface catalogueInterface extends dtoCommons<number | string> {
  name: string;
  description: string;
}

export interface catalogueQuery {
  id?: number;
  name?: string;
}

export interface catalogueModal {
  typeCatalogue: string;
  title: string;
  catalogue?: catalogueInterface;
  afterComplete?: (
    data: catalogueInterface,
    matDialog: MatDialog,
    matDialogRef: MatDialogRef<CatalogueFormComponent>
  ) => void;
}
export interface pagDto<T> {
  items: T[];
  total: number;
  index: number;
  totalPages: number;
}

export interface pagOptions<t> {
  pageSize?: number;
  pageNumber?: number;
  query?: t;
  all?: boolean;
}

export interface localStorExp {
  key: string;
  exp: Date | null;
}

export interface dtoCommons<idClass> {
  id?: idClass;
}
export interface homeSvc {
  title: string;
  get(query: pagOptions<any>): Observable<pagDto<any>>;
  delete(id: number): Observable<any>;
  formComponent: any;
  submenu?: menuBasicInterface[];
  query?: any;
  showEdit?: boolean;
  showDelete?: boolean;
  showCreate?: boolean;
}

export interface formModalDto {
  title: string;
  form: FormGroup;
  data?: any;
  dialogRef: MatDialogRef<any>;
  post: (data: any) => Observable<any>;
  put: (id: number, data: any) => Observable<any>;
  map?: (data: any) => any;
  mapEdit?: (data: any) => any;
  finalizeEdit?: () => void;
}

export interface infoModalDto<t> {
  routerAct: ActivatedRoute;
  data: t;
}

export interface menuBasicInterface {
  text: string;
  icon: string;
  click: clickTypeBasic;
  show?: (object: any) => boolean;
}
export type clickTypeBasic = string | ((object: any) => void);
