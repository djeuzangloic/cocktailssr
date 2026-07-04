import { Routes } from "@angular/router";
import { Admin } from "./admin";
import { AdminUser } from "./views/admin-user/admin-user";


export const routes: Routes = [
    {
        path: '',
        component: Admin,
        children: [
            {
                path: 'users',
                component: AdminUser,
            },
            {
                path: 'cocktails',
                loadChildren: async() =>
                 (await import('./views/admin-cocktails/admin-cocktail.routes')).routes,
    
                
            },
            {
                path: '',
                redirectTo: 'Cocktails',
                pathMatch: 'full',
            },
        ],
    },
];