import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ListConference } from './pages/list-conference/list-conference';
import { DetailConference } from './pages/detail-conference/detail-conference';

export const routes: Routes =
[
    {path:'home', component: Home},
    {path:'List' , component : ListConference},
    {path : '', redirectTo:'home', pathMatch:'full'},
    {path:'conference/:id', component: DetailConference},
];
