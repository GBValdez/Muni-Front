import { catalogueInterface, dtoCommons } from '@utils/commons.interface';

interface reportsDtoBase {
  location: string;
  description: string;
  title: string;
}

export interface reportDtoCreation extends reportsDtoBase {
  typeId: number;
}

export interface reportDto extends dtoCommons<number>, reportsDtoBase {
  status: catalogueInterface;
  type: catalogueInterface;
}
