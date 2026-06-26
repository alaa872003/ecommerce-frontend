import { ICategory } from '../models/category.model';
import { ISubcategory } from '../models/subCategory.model';

const clothingCategory: ICategory = {
  name: 'Clothing',
  slug: 'clothing',
  desc: 'Trending outfits for every season.',
  imgURL: 'img/cat-1.jpg',
  subCategories: []
};

const accessoriesCategory: ICategory = {
  name: 'Accessories',
  slug: 'accessories',
  desc: 'Complete your look with stylish accessories.',
  imgURL: 'img/cat-2.jpg',
  subCategories: []
};

const shoesCategory: ICategory = {
  name: 'Shoes',
  slug: 'shoes',
  desc: 'Comfortable and fashionable footwear.',
  imgURL: 'img/cat-3.jpg',
  subCategories: []
};

const bagsCategory: ICategory = {
  name: 'Bags',
  slug: 'bags',
  desc: 'Everyday bags and travel companions.',
  imgURL: 'img/cat-4.jpg',
  subCategories: []
};

export const MOCK_SUBCATEGORIES: ISubcategory[] = [
  {
    name: 'Shirts',
    slug: 'shirts',
    desc: 'Smart and casual shirts.',
    category: clothingCategory,
  },
  {
    name: 'Hoodies',
    slug: 'hoodies',
    desc: 'Cozy hoodies for everyday wear.',
    category: clothingCategory,
  },
  {
    name: 'Belts',
    slug: 'belts',
    desc: 'Leather belts and waist accessories.',
    category: accessoriesCategory,
  },
  {
    name: 'Travel Bags',
    slug: 'travel-bags',
    desc: 'Spacious bags for travel and work.',
    category: bagsCategory,
  },
];

clothingCategory.subCategories = MOCK_SUBCATEGORIES.filter(
  (sub) => sub.category.slug === clothingCategory.slug,
);
accessoriesCategory.subCategories = MOCK_SUBCATEGORIES.filter(
  (sub) => sub.category.slug === accessoriesCategory.slug,
);
bagsCategory.subCategories = MOCK_SUBCATEGORIES.filter(
  (sub) => sub.category.slug === bagsCategory.slug,
);
shoesCategory.subCategories = [];

export const MOCK_CATEGORIES: ICategory[] = [
  clothingCategory,
  accessoriesCategory,
  shoesCategory,
  bagsCategory,
];
