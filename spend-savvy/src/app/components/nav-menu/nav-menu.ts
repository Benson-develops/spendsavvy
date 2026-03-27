import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-nav-menu',
  imports: [RouterModule, CommonModule],
  templateUrl: './nav-menu.html',
  styleUrl: './nav-menu.scss',
})
export class NavMenu {
  constructor(
    public router: Router
  ){}
  menuItems = [
    { id: 1, label: 'Dashboard', link: '/home'},
    { id: 2, label: 'Expenses', link: '/expenses' },
    { id: 3, label: 'Reports' , link: '/reports'},
    { id: 4, label: 'Categories', link: '/categories'},
  ];

  trackByFn(index: number, item: any) {
    return item.id; // or item.id if you have unique ids
  }
}
