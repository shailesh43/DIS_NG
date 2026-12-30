import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'companies',
    loadComponent: () =>
      import('./pages/companies/companies').then((m) => m.CompaniesList),
  },
  {
    path: 'directors',
    loadComponent: () =>
      import('./pages/directors/directors').then((m) => m.DirectorsList),
  },
  {
    path: 'directors/:din',
    loadComponent: () =>
      import('./pages/directors/directors-profile').then((m) => m.DirectorProfile),
  },
  {
    path: 'my-directors',
    loadComponent: () =>
      import('./pages/my-directors/my-directors').then((m) => m.MyDirectors),
  },
  {
    path: 'my-companies',
    loadComponent: () =>
      import('./pages/my-companies/my-companies').then((m) => m.MyCompanies),
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('./pages/settings/settings').then((m) => m.Settings),
  },
  { path: '**', redirectTo: '' },
];