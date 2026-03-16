import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../../auth';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  constructor(
    private auth: Auth,
    private router: Router
  ) {}
  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
