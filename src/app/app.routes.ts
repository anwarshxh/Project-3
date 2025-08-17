import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Districts } from './pages/districts/districts';
import { Contactus } from './pages/contactus/contactus';
export const routes: Routes = [
    {
        path:'',
        component: Home
    },
    {
        path: 'district',
        component: Districts
    },
    {
        path: 'contactus',
        component: Contactus
    },
];
