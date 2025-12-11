import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Users } from '../../users/users';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink,RouterLinkActive,Users],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {

}
