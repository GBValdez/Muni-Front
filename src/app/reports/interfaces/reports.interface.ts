import { catalogueInterface, dtoCommons } from '@utils/commons.interface';
import { UserDto } from '@utils/modules/user/interface/user.interface';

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
  userCreate: UserDto;
  votes: number;
  voteMe: boolean;
}

export interface declineReportDto {
  reasonForRejection: string;
  accepted: boolean;
}
