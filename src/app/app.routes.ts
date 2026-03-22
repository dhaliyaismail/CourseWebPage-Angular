import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Card } from './card/card';
import { Contact } from './contact/contact';
import { Products } from './products/products';

export const routes: Routes = [
    {path: '',component: Home},
    {path:'courses',component: Card},
    {path:'products',component:Products},
    {path:'contact',component: Contact}
];
