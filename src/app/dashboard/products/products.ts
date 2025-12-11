import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { CategoryService } from '../../core/services/category.service';
import { SubcategoryService } from '../../core/services/subcategory.service';
import { IProduct } from '../../core/models/product.model';
import { ICategory } from '../../core/models/category.model';
import { ISubcategory } from '../../core/models/subCategory.model';
import { environment } from '../../../environments/environment';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  templateUrl: './products.html',
  imports:[ReactiveFormsModule,CommonModule],
  styleUrls: ['./products.css']
})
export class Products implements OnInit {
  products!: IProduct[] ;
  categories!: ICategory[] ;
  subcategories!: ISubcategory[] ;

  productForm!: FormGroup;
  editForm!: FormGroup;
  selectedImage!: File;
  staticURL = environment.staticFilesURL;
  showForm = false;
  updatedFormData!: FormData;

  constructor(
    private _productService: ProductService,
    private _categoryService: CategoryService,
    private _subCategoryService: SubcategoryService
  ) {}

  ngOnInit() {
    this.initForm();
     this.initEditForm();
    this.loadProducts();
    this.loadCategories();
  }

  initForm() {
    this.productForm = new FormGroup({
      sku: new FormControl('', Validators.required),
      name: new FormControl('', Validators.required),
      desc: new FormControl('', Validators.required),
      price: new FormControl('', Validators.required),
      rating: new FormControl('', Validators.required),
      stock: new FormControl('', Validators.required),
      category: new FormControl('', Validators.required),
      subcategory: new FormControl('', Validators.required),
      image: new FormControl(null, Validators.required)
    });
  this.productForm.get('category')?.valueChanges.subscribe(categorySlug => {

  console.log("Selected category value =", categorySlug);
  console.log("Is it undefined?", categorySlug === undefined);
    if (categorySlug && categorySlug !== '' && categorySlug !== undefined) {
      this.loadSubCategories(categorySlug);
    } else {
      this.subcategories = [];
      this.productForm.get('subcategory')?.setValue('');
    }
  });
  }

  loadProducts() {
    this._productService.getAllProducts().subscribe({
      next: res => (this.products = res.data),
      error: err => console.error(err)
    });
  }

  loadCategories() {
    this._categoryService.getAllCategories().subscribe({
      next: res => {(this.categories = res.data);
            console.log("First category fields:", Object.keys(this.categories[0]));

      },

      error: err => console.error(err)
    });
    console.log("==>goto sub category");

  }

  loadSubCategories(slug: string) {
  console.log("in load subCategories: ",slug);

    this._subCategoryService.getSubCategoriesByCategory(slug).subscribe({
      next: res =>{this.subcategories = res.data
        console.log("First category:", this.categories[0]);
          console.log("Categories data:", this.categories);

      },
      error: err => console.error(err)
    });
  }

  onImageSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedImage = input.files[0];
    }
  }

  addProduct() {
    const formData = new FormData();
    formData.append('sku', this.productForm.value.sku);
    formData.append('name', this.productForm.value.name);
    formData.append('desc', this.productForm.value.desc);
    formData.append('price', this.productForm.value.price);
    formData.append('rating', this.productForm.value.rating);
    formData.append('stock', this.productForm.value.stock);
    formData.append('categorySlug', this.productForm.value.category);
    formData.append('subcategorySlug', this.productForm.value.subcategory);
    formData.append('img', this.selectedImage);
    this._productService.addProduct(formData).subscribe({

      next: res => {
        console.log('Product added', res);
        this.loadProducts();
        this.productForm.reset();
        this.selectedImage = undefined!;
        this.showForm = false;
      },
      error: err => console.error(err)
    });
  }

currentSlug!: string ;
editImage!:File;
onEditImageSelected(event: Event) {
  const input = event.target as HTMLInputElement;
  if (input.files && input.files.length > 0) {
    this.editImage = input.files[0];
  }
}


initEditForm() {
  this.editForm = new FormGroup({
    newName: new FormControl('', Validators.required),
    newDesc: new FormControl('', Validators.required),
    newPrice: new FormControl('', Validators.required),
    newCategorySlug: new FormControl('', Validators.required),
    newSubCategorySlug: new FormControl('', Validators.required),
    newRating: new FormControl('', Validators.required),
    newStock: new FormControl('', Validators.required)
  });
  this.editForm.get('newCategorySlug')?.valueChanges.subscribe(categorySlug => {
  if (categorySlug) {
    this.loadSubCategories(categorySlug);
    this.editForm.get('newSubCategorySlug')?.setValue('');
  }
});
}

startEdit(product: IProduct) {
  this.currentSlug = product.slug;

  this.editForm.patchValue({
    newName: product.name,
    newDesc: product.desc,
    newPrice: product.price,
    newCategorySlug: product.categorySlug,
    newSubCategorySlug: product.subcategorySlug,
    newRating: product.rating,
    newStock: product.stock
  });

  console.log("Editing: ", product.slug);
}

// editProductSubmit() {
//   const fd = new FormData();
//   console.log("in editProductSubmit");

//   fd.append("newName", this.editForm.value.newName);
//   fd.append("newDesc", this.editForm.value.newDesc);
//   fd.append("newPrice", this.editForm.value.newPrice);
//   fd.append("newCategorySlug", this.editForm.value.newCategorySlug);
//   fd.append("newSubCategorySlug", this.editForm.value.newSubCategorySlug);
//   fd.append("newRating", this.editForm.value.newRating);
//   fd.append("newStock", this.editForm.value.newStock);

//   // لو في صورة
//   if (this.selectedImage) {
//     fd.append("img", this.selectedImage);
//       console.log("in selected Image");
//   }

//   this._productService.editProduct(this.currentSlug, fd);
// }

editProductSubmit() {
  const fd = new FormData();

  fd.append("newName", this.editForm.value.newName);
  fd.append("newDesc", this.editForm.value.newDesc);
  fd.append("newPrice", this.editForm.value.newPrice);
  fd.append("newCategorySlug", this.editForm.value.newCategorySlug);
  fd.append("newSubCategorySlug", this.editForm.value.newSubCategorySlug);
  fd.append("newRating", this.editForm.value.newRating);
  fd.append("newStock", this.editForm.value.newStock);

  if (this.editForm) {
    fd.append("img", this.editImage);
  }

  this._productService.editProduct(this.currentSlug, fd).subscribe({
    next: res => {
      console.log("Product updated", res);
      this.loadProducts();
      this.currentSlug = "";
      this.editForm.reset();
      this.editImage = undefined!;
    },
    error: err => console.error(err)
  });
}

deleteProduct(productSlug: string) {
  this._productService.deleteProduct(productSlug).subscribe({
    next: res => {
      this.products = this.products.filter(p => p.slug !== productSlug);
      console.log('Product deleted', res);
    },
    error: err => console.error(err)
  });
}

}
