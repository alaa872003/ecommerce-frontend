import { ISubcategory } from "./subCategory.model";

export interface ICategory{
    subCategories: ISubcategory[];
    name:string;
    slug:string;
    desc:string;
    imgURL?: string;
    // isActive: boolean;
    // isDeleted: boolean;
}

export interface ICategoriesResponse{
    message:string;
    data:ICategory[];
}

export interface ICategoryResponse{
    message:string;
    data:ICategory;
}
