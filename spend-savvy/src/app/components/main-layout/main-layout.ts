import { Component } from '@angular/core';
import { Toolbar } from '../toolbar/toolbar';
import { Router } from '@angular/router';
import { Dashboard } from '../modules/dashboard/dashboard';
import { Expenses } from '../modules/expenses/expenses';
import { Categories } from '../modules/categories/categories';
import { Reports } from '../modules/reports/reports';


@Component({
  selector: 'app-main-layout',
  imports: [Toolbar, Dashboard, Expenses, Reports, Categories],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayout {
  constructor(
    public router: Router
  ) {}
}
