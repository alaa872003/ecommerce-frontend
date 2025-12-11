import { Component, OnInit } from '@angular/core';
import { Footer } from "./shared/footer/footer";
import { RouterOutlet } from "@angular/router";
import { Topbar } from "./shared/topbar/topbar";
import { Navbar } from "./shared/navbar/navbar";
import { Home } from "./home/home";
import { AuthService } from '../core/services/auth.service';

@Component({
  selector: 'app-layout',
  imports: [Footer, RouterOutlet, Topbar, Navbar],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  
}
