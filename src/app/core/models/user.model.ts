export interface IAddress {
  address: string;
  isDefault: boolean;
}
export interface IUser{
token: string;
name:string;
password:string;
role:string;
email:string;
phone:string;

}

export interface IUsersResponse{
    message:string;
    data: IUser[]
}
export interface IUserResponse{
    message:string;
    data: IUser
}
