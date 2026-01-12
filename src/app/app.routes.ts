import { Routes } from '@angular/router';
import { GroupListComponent } from './listing/components/groups/groups';

export const routes: Routes = [
    { path: '', redirectTo: 'groups', pathMatch: 'full' },

    { path: 'groups', component: GroupListComponent },

    // fallback
    { path: '**', redirectTo: 'groups' }
];
