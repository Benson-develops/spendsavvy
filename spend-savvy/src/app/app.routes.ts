import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';
import { authGuard } from './auth-guard';
import { MainLayout } from './components/main-layout/main-layout';

export const routes: Routes = [
    {path:'', redirectTo: 'login', pathMatch:'full'},
    {path:'login', component: Login},
    {path:'dashboard', component: Dashboard, canActivate: [authGuard]},
    {path: 'home', component: MainLayout, canActivate: [authGuard]},
];
