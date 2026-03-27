import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { authGuard } from './auth-guard';
import { MainLayout } from './components/main-layout/main-layout';

export const routes: Routes = [
    {path:'', redirectTo: 'login', pathMatch:'full'},
    {path:'login', component: Login},
    {path:'register', loadComponent: () => import('./components/register/register').then(m => m.Register)},
    {path: 'home', component: MainLayout, canActivate: [authGuard]},
    {path: 'expenses', component: MainLayout, canActivate: [authGuard]},
    {path: 'reports', component: MainLayout, canActivate: [authGuard]},
    {path: 'categories', component: MainLayout, canActivate: [authGuard]}

];
