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
import { Account } from './layout/account/account';
import { Report } from './dashboard/report/report';
import { Orders } from './dashboard/orders/orders';
import { Categories } from './dashboard/categories/categories';
import { Subcategories } from './dashboard/subcategories/subcategories';
import { TestimonialService } from './core/services/testimonial.service';
import { Products } from './dashboard/products/products';
import { Cart } from './layout/cart/cart';

export const routes: Routes = [
  {path:"",component:Layout,children:[
    {path:"", redirectTo:"home",pathMatch:"full"},
    {path:"home",component:Home},
    {path:"shop",component:Shop},
    {path:"cart",component:Cart},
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
    {path:'orders',component:Orders},
    {path:'categories',component:Categories},
    {path:'subcategories',component:Subcategories},
    {path:'report',component:Report},
    {path:'testimonials',component:TestimonialService},
  ]},
    {path:"rej",component:Rej,canDeactivate: [rejDeactivateGuard]
    },
    {path:"login", component:Login},
    {path:"**",component:Notfound}
];
