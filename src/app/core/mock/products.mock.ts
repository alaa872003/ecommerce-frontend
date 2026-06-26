import { IProduct } from '../models/product.model';
import { ICategory } from '../models/category.model';
import { ISubcategory } from '../models/subCategory.model';

const categoryClothing: ICategory = {
  name: 'Clothing',
  slug: 'clothing',
  desc: 'Casual and fashionable clothes',
  subCategories: []
};

const subCategoryShirts: ISubcategory = {
  name: 'Shirts',
  slug: 'shirts',
  desc: 'Regular and smart shirts',
  category: categoryClothing
};

categoryClothing.subCategories = [subCategoryShirts];

const categoryAccessories: ICategory = {
  name: 'Accessories',
  slug: 'accessories',
  desc: 'Accessories for every outfit',
  subCategories: []
};

const subCategoryBags: ISubcategory = {
  name: 'Bags',
  slug: 'bags',
  desc: 'Everyday and travel bags',
  category: categoryAccessories
};

categoryAccessories.subCategories = [subCategoryBags];

export const MOCK_PRODUCTS: IProduct[] = [
  {
    _id: '1',
    sku: 'SKU001',
    name: 'Black Leather Jacket',
    price: 129.99,
    slug: 'black-leather-jacket',
    rating: 5,
    desc: 'A premium leather jacket with a modern fit.',
    stock: 12,
    imgURL: 'img/product-1.jpg',
    categorySlug: categoryClothing,
    subcategorySlug: subCategoryShirts,
  },
  {
    _id: '2',
    sku: 'SKU002',
    name: 'White Cotton Shirt',
    price: 45.0,
    slug: 'white-cotton-shirt',
    rating: 4,
    desc: 'Soft cotton shirt perfect for work and weekends.',
    stock: 26,
    imgURL: 'img/product-2.jpg',
    categorySlug: categoryClothing,
    subcategorySlug: subCategoryShirts,
  },
  {
    _id: '3',
    sku: 'SKU003',
    name: 'Blue Denim Jeans',
    price: 69.99,
    slug: 'blue-denim-jeans',
    rating: 4,
    desc: 'Classic denim jeans with a comfortable cut.',
    stock: 18,
    imgURL: 'img/product-3.jpg',
    categorySlug: categoryClothing,
    subcategorySlug: subCategoryShirts,
  },
  {
    _id: '4',
    sku: 'SKU004',
    name: 'Brown Weekend Bag',
    price: 88.0,
    slug: 'brown-weekend-bag',
    rating: 5,
    desc: 'Durable leather bag for weekend getaways.',
    stock: 9,
    imgURL: 'img/product-4.jpg',
    categorySlug: categoryAccessories,
    subcategorySlug: subCategoryBags,
  },
  {
    _id: '5',
    sku: 'SKU005',
    name: 'Black Sunglasses',
    price: 34.5,
    slug: 'black-sunglasses',
    rating: 4,
    desc: 'Stylish sunglasses with UV protection.',
    stock: 40,
    imgURL: 'img/product-5.jpg',
    categorySlug: categoryAccessories,
    subcategorySlug: subCategoryBags,
  },
  {
    _id: '6',
    sku: 'SKU006',
    name: 'Grey Hoodie',
    price: 59.0,
    slug: 'grey-hoodie',
    rating: 5,
    desc: 'Comfortable hoodie for daily wear.',
    stock: 20,
    imgURL: 'img/product-6.jpg',
    categorySlug: categoryClothing,
    subcategorySlug: subCategoryShirts,
  },
  {
    _id: '7',
    sku: 'SKU007',
    name: 'Red Sports Cap',
    price: 22.0,
    slug: 'red-sports-cap',
    rating: 3,
    desc: 'Breathable cap for outdoor activities.',
    stock: 33,
    imgURL: 'img/product-7.jpg',
    categorySlug: categoryAccessories,
    subcategorySlug: subCategoryBags,
  },
  {
    _id: '8',
    sku: 'SKU008',
    name: 'Slim Fit Trousers',
    price: 75.0,
    slug: 'slim-fit-trousers',
    rating: 4,
    desc: 'Modern fit trousers for smart-casual looks.',
    stock: 15,
    imgURL: 'img/product-8.jpg',
    categorySlug: categoryClothing,
    subcategorySlug: subCategoryShirts,
  }
];
