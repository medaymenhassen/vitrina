import { Routes } from '@angular/router';
import { VitrineComponent } from './vitrine/vitrine.component';

export const routes: Routes = [
  { path: '', component: VitrineComponent },
  { path: '**', redirectTo: '', pathMatch: 'full' }
];
