import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Login } from './login/login';
import { Notfound } from './notfound/notfound';
import { Home } from './layout/home/home';
import { Rej } from './rej/rej';
import { Dashboard } from './dashboard/dashboard';
import { Users } from './dashboard/users/users';
import { Shop } from './layout/shop/shop';
import { ProductDetails } from './layout/product-details/product-details';
import { adminGuard } from './core/guards/admin-guard';
import { rejDeactivateGuard } from './core/guards/rej-deactivate-guard';
import { acountMatchGuard } from './core/guards/acount-match-guard';
import { Report } from './dashboard/report/report';
import { DashboardOrdersComponent } from './dashboard/orders/orders';
import { Categories } from './dashboard/categories/categories';
import { Subcategories } from './dashboard/subcategories/subcategories';
import { TestimonialService } from './core/services/testimonial.service';
import { Products } from './dashboard/products/products';
import {  CartComponent } from './layout/cart/cart';
import { Order } from './layout/order/order';
import { AddTestimonials } from './layout/add-testimonials/add-testimonials';
import { Testimonials } from './dashboard/testimonials/testimonials';

export const routes: Routes = [
  {path:"",component:Layout,children:[
    {path:"", redirectTo:"home",pathMatch:"full"},
    {path:"home",component:Home},
    {path:"shop",component:Shop},
    {path:"cart",component:CartComponent},
    {path:"order",component:Order},
    {path:"add-testimonial",component:AddTestimonials},
    {path:"products/:slug",component:ProductDetails},
    // {path:"account",component:Account,canActivate:[clientGuard]},
    {path:"account",loadComponent:()=>import('./layout/account/account').then(c=> c.Account),canMatch:[acountMatchGuard]},

  ]},
  {
    path:"dashboard",
    component:Dashboard,
    canActivate:[adminGuard],
    children:[
    {path:"", redirectTo:"users",pathMatch:"full"},
    {path:'users',component:Users},
    {path:'products',component:Products},
    {path:'orders',component:DashboardOrdersComponent},
    {path:'categories',component:Categories},
    {path:'subcategories',component:Subcategories},
    {path:'report',component:Report},
    {path:'testimonials',component:Testimonials},
  ]},
    {path:"rej",component:Rej,canDeactivate: [rejDeactivateGuard]
    },
    {path:"login", component:Login},
    {path:"**",component:Notfound}
];
