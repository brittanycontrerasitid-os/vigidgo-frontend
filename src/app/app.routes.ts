import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Reportar } from './pages/reportar/reportar';
import { MisReportes } from './pages/mis-reportes/mis-reportes';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'reportar', component: Reportar },
  { path: 'mis-reportes', component: MisReportes },
];