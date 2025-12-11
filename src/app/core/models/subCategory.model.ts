import { ICategory } from "./category.model";

export interface ISubcategory{
    name:string;
    slug :string;
    desc:string;
    category:ICategory
}
export interface ISubcategoriesResponse{
    message:string;
    data:ISubcategory[];
}

export interface ISubcategoryResponse{
    message:string;
    data:ISubcategory;
}
