import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Nosotros } from './pages/nosotros/nosotros';
import { Products } from './pages/products/products';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'nosotros', component: Nosotros },
  { path: 'productos', component: Products },
  { path: 'contacto', component: Contact },
  { path: '**', redirectTo: '' }, // Wildcard route for a 404 page
];
