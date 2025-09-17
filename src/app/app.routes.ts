import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout';
import { EstacionesComponent } from './features/estaciones/estaciones/estaciones.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: 'estaciones', component: EstacionesComponent },
      { path: '', redirectTo: 'estaciones', pathMatch: 'full' }
    ]
  }
];
