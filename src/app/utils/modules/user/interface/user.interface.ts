export interface UserDto {
  userName: string;
  Email: string;
  isActive?: boolean;
  roles?: string[];
  name: string;
}
export interface UserCreateDto extends clienteDto {
  password: string;
  UserName: string;
}

export interface userQueryFilter {
  UserName?: string;
  Email?: string;
}
export interface userUpdateDto {
  roles: string[];
  status: boolean;
}

export interface clienteDto {
  name: string;
  birthdate: Date;
  Email: string;
  PhoneNumber: string;
  address: string;
  dpi: string;
}
