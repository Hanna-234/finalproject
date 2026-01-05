import { Routes } from '@angular/router';
import { Card } from './card/card';
import { Singlelistview } from './singlelistview/singlelistview';
import { Home } from './home/home';
import { Contact } from './contact/contact';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'card', component: Card },
    { path: 'singleview-list/:titleid', component: Singlelistview },
    { path: 'contact', component: Contact }
];
