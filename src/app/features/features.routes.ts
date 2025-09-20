import { Routes } from '@angular/router';
import { FeaturesComponent } from './features.component';

export const routes: Routes = [
  {
    path: '',
    component: FeaturesComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: '/dashboard',
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./dashboard/dashboard.component').then(
            (c) => c.DashboardComponent
          ),
      },
      {
        path: 'events',
        loadComponent: () =>
          import('./events/events.component').then((c) => c.EventsComponent),
      },
    ],
  },
];
