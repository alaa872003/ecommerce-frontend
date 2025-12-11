import { Component } from '@angular/core';
import { ISubcategory } from '../../core/models/subCategory.model';
import { ICategory } from '../../core/models/category.model';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SubcategoryService } from '../../core/services/subcategory.service';
import { CategoryService } from '../../core/services/category.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-subcategories',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './subcategories.html',
  styleUrl: './subcategories.css',
})
export class Subcategories {

 subcategories!: ISubcategory[];
  categories!: ICategory[];
  subcategoryForm!: FormGroup;
  editForm!: FormGroup;
  currentSlug!: string;
    showForm = false;


  constructor(
    private _subcategoryService: SubcategoryService,
    private _categoryService: CategoryService
  ) {}

  ngOnInit() {
    this.initForm();
    this.initEditForm();
    this.loadCategories();
    this.loadSubCategories();
  }

  initForm() {
    this.subcategoryForm = new FormGroup({
      name: new FormControl('', Validators.required),
      slug: new FormControl('', Validators.required),
      desc: new FormControl('', Validators.required),
      categorySlug: new FormControl('', Validators.required)
    });
  }

  initEditForm() {
    this.editForm = new FormGroup({
      newName: new FormControl('', Validators.required),
      newSlug: new FormControl('', Validators.required),
      newDesc: new FormControl('', Validators.required),
      newCategorySlug: new FormControl('', Validators.required)
    });
  }

  loadCategories() {
    this._categoryService.getAllCategories().subscribe({
      next: res => this.categories = res.data,
      error: err => console.error(err)
    });
  }

  loadSubCategories() {
    this._subcategoryService.getAllSubCategories().subscribe({
      next: res => this.subcategories = res.data,
      error: err => console.error(err)
    });
  }

  addSubCategory() {
      console.log("Submitting subcategory form:", this.subcategoryForm.value);


    this._subcategoryService.addSubCategory(this.subcategoryForm.value).subscribe({
      next: res => {
        console.log('Subcategory added', res);
        this.loadSubCategories();
        this.subcategoryForm.reset();
      },
      error: err => console.error(err)
    });
  }

  startEdit(sub: ISubcategory) {
    this.currentSlug = sub.slug;
    this.editForm.patchValue({
      newName: sub.name,
      newSlug: sub.slug,
      newDesc: sub.desc,
      newCategorySlug: sub.category.slug
    });
  }

  editSubCategorySubmit() {
    this._subcategoryService.editSubCategory(this.currentSlug, this.editForm.value).subscribe({
      next: res => {
        console.log('Subcategory updated', res);
        this.loadSubCategories();
        this.currentSlug = '';
      },
      error: err => console.error(err)
    });
  }

  deleteSubCategory(slug: string) {
    this._subcategoryService.deleteSubCategory(slug).subscribe({
      next: res => {
        this.subcategories = this.subcategories.filter(s => s.slug !== slug);
        console.log('Subcategory deleted', res);
      },
      error: err => console.error(err)
    });
  }
}
