import { Routes } from '@angular/router';
import { UserregisterComponent } from './userregister/userregister.component';
import { UserloginComponent } from './userlogin/userlogin.component';
import { UserprofileComponent } from './userprofile/userprofile.component';
export const routes: Routes = [
    {path:'',component:UserregisterComponent},
    {path:'login',component:UserloginComponent},
    {path:'userprofile/:id',component:UserprofileComponent}
];
