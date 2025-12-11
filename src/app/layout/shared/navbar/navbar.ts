import { Component, OnInit } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { ICategory } from '../../../core/models/category.model';
import { CategoryService } from '../../../core/services/category.service';
import { environment } from '../../../../environments/environment';
import { CategoryDetail } from "../../home/catrgories/category-detail/category-detail";
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar{


}
