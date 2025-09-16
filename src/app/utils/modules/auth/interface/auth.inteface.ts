export interface authUserInterface {
  Email: string;
  token: string;
  expiration: Date;
  roles: string[];
  userName: string;
  clientId?: number;
}
