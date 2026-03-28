import { Routes } from '@angular/router';
import { BerryFirmnessComponent } from './berry-firmness/berry-firmness';
import { BerryFlavorComponent } from './berry-flavor/berry-flavor';

export const routes: Routes = [
  { path: '', component: BerryFirmnessComponent },
  { path: 'firmness', component: BerryFirmnessComponent },
  { path: 'flavor', component: BerryFlavorComponent }
];
