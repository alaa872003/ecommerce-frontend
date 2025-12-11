export interface ITestimonialUser {
  _id: string;
  name?: string;
  email?: string;
}

export interface ITestimonial {
  _id: string;
  user: ITestimonialUser | string; // object أو ID
  review: string;
  isApproved: boolean;
  isDeleted: boolean;
  createdAt: string;
}
