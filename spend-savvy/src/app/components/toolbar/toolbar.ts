import { Component } from '@angular/core';
import { Auth } from '../../auth';
import { Router } from '@angular/router';
import { NavMenu } from '../nav-menu/nav-menu';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-toolbar',
  imports: [NavMenu],
  templateUrl: './toolbar.html',
  styleUrl: './toolbar.scss',
})
export class Toolbar {
  constructor(
    private auth: Auth,
    private router: Router,
    private toastr: ToastrService
  ) {}
  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
    this.toastr.success('Logged out successfully');
  }
}
