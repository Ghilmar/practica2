import { Routes } from '@angular/router';
import { ClientPage } from './UI/pages/client-page/client-page';
import { Home } from './UI/pages/home/home';
import { PageSecretaria } from './UI/components/page-secretaria/page-secretaria';

export const routes: Routes = [

    {
        path: '',
        component: Home
    },
    {
        path: 'clientes',
        component: ClientPage
    },
    {
        path: 'secretarias',
        component: PageSecretaria
    }
];
