import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { LoginComponent } from './features/login/login.component';
import { PortifolioComponent } from './features/portifolio/portifolio.component';

const routes: Routes = [
  {path:'dashboard', component: DashboardComponent},
  {path:'login', component: LoginComponent},
  {path:'portifolio', component: PortifolioComponent},
  {path: '', redirectTo: 'dashboard', pathMatch: 'full'},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
