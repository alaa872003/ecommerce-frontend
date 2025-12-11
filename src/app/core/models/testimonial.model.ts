import { IUser } from "./user.model";

export interface ITestimonial {
  _id: string;
  user: IUser | string;
  review: string;
  // createdAt: Date;
}

export interface ITestimonialResponse {
  message: string;
  data: ITestimonial ;
}
export interface ITestimonialsResponse {
  message: string;
  data: ITestimonial[];
}
