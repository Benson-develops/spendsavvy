import { Component } from '@angular/core';
import { Auth } from '../../auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-main-layout',
  imports: [],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayout {
    constructor(
    private auth: Auth,
    private router: Router
  ) {}
    logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
