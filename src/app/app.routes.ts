import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { DemandeRvComponent } from './features/demande-rv/demande-rv.component';
import { FormDemandeComponent } from './features/private/form-demande/form-demande.component';
import { RvComponent } from './features/rv/rv.component';


export const routes: Routes = [
    {
        path:"dash",
        component:DashboardComponent
    },
    {
        path:"form-demande",
        component:FormDemandeComponent
    },
    {
        path:"demande-rv",
        component:DemandeRvComponent
    },
    {
        path:"rv",
        component:RvComponent
    },
    
];
