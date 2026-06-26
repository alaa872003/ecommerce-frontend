import { ICategory } from "./category.model";
import { ISubcategory } from "./subCategory.model";

export interface IProduct{
  _id: string;
  sku:string;
  name:string;
  price:number;
  slug:string;
  rating:number;
  desc:string;
  stock:number;
  imgURL:string;
  color?: string;
  sizes?: string[];
  categorySlug:ICategory;
  subcategorySlug:ISubcategory;


}

export interface IProductsResponse{
    message:string;
    data:IProduct[];
}

export interface IProductResponse{
    message:string;
    data:IProduct;
}
