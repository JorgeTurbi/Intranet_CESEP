import { IUserProfile } from "./IUserProfile";

export interface IResponseLogin
{
    token:string;
  expiresAt:Date;
  user:IUserProfile;
}
