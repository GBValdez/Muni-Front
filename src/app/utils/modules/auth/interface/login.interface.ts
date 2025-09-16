export interface loginInterface {
  Email: string;
  password: string;
}
export interface responseLoginInterface {
  token: string;
  expiration: Date;
}
