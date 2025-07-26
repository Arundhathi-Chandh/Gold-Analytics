import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { LoginComponent } from './features/login/login.component';
import { PortfolioComponent } from './features/portfolio/portfolio.component';
import { AuthGuard } from './core/guards/auth.guard';
import { PurchaseDetailsComponent } from './features/purchase-details/purchase-details.component';

const routes: Routes = [
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard]

  },
  {
    path: 'login',
    component: LoginComponent

  },
  {
    path: 'portfolio',
    component: PortfolioComponent,
    canActivate: [AuthGuard]

  },
  {
    path: 'purchase/:id',
    component: PurchaseDetailsComponent,
    canActivate: [AuthGuard]
  },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: '/dashboard' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
