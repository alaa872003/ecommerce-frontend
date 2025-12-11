import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ICategory } from '../../core/models/category.model';
import { CategoryService } from '../../core/services/category.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-categories',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories {
   categories!: ICategory[];
  categoryForm!: FormGroup;
  editForm!: FormGroup;
  currentSlug!: string;
  showForm = false;

  constructor(private _categoryService: CategoryService) {}
   ngOnInit() {
    this.initForm();
    this.initEditForm();
    this.loadCategories();
  }

  initForm() {
    this.categoryForm = new FormGroup({
      name: new FormControl('', Validators.required),
      desc: new FormControl('', Validators.required),
      slug: new FormControl('', Validators.required)
    });
  }

  initEditForm() {
    this.editForm = new FormGroup({
      newName: new FormControl('', Validators.required),
      newDesc: new FormControl('', Validators.required),
      newSlug: new FormControl('', Validators.required)
    });
  }

  loadCategories() {
    this._categoryService.getAllCategories().subscribe({
      next: res => this.categories = res.data,
      error: err => console.error(err)
    });
  }

  addCategory() {
    this._categoryService.addCategory(this.categoryForm.value).subscribe({
      next: res => {
        console.log('Category added', res);
        this.loadCategories();
        this.categoryForm.reset();
        this.showForm = false;
      },
      error: err => console.error(err)
    });
  }

  startEdit(category: ICategory) {
    this.currentSlug = category.slug;
    this.editForm.patchValue({
      newName: category.name,
      newDesc: category.desc,
      newSlug: category.slug
    });
  }

  editCategorySubmit() {
    this._categoryService.editCategory(this.currentSlug, this.editForm.value).subscribe({
      next: res => {
        console.log('Category updated', res);
        this.loadCategories();
        this.currentSlug = '';
      },
      error: err => console.error(err)
    });
  }

  deleteCategory(slug: string) {
    this._categoryService.deleteCategory(slug).subscribe({
      next: res => {
        this.categories = this.categories.filter(c => c.slug !== slug);
        console.log('Category deleted', res);
      },
      error: err => console.error(err)
    });
  }
}
