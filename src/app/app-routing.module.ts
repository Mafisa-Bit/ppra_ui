import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardContainerComponent } from './pages/dashboard/dashboard-container.component';
import { AuthComponent } from './pages/auth/auth.component';
import { AnnualPerformancePlanListComponent } from './pages/planning/annual-performance-plans/list/annual-performance-plan-list.component';
import { AnnualPerformancePlanManageComponent } from './pages/planning/annual-performance-plans/manage/annual-performance-plan-manage.component';
import { RiskRegisterListComponent } from './pages/risk-registers/risk-registers/list/risk-register-list.component';
import { RiskRegisterManageComponent } from './pages/risk-registers/risk-registers/manage/risk-register-manage.component';
import { PageNotFoundComponent } from './pages/page-not-found/page-not-found.component';
import { SelectRiskTypeComponent } from './pages/create-risk/select-risk-type/select-risk-type.component';

const routes: Routes = [
  { path: 'auth', component: AuthComponent },
  { path: 'dashboard', component: DashboardContainerComponent },
  { path: '', component: DashboardContainerComponent },
  { path: 'planning/annual-performance-plans', component: AnnualPerformancePlanListComponent },
  { path: 'planning/annual-performance-plans/manage', component: AnnualPerformancePlanManageComponent },
  { path: 'risk-and-assurance/risk-registers', component: RiskRegisterListComponent },
  { path: 'risk-and-assurance/risk-registers/manage', component: RiskRegisterManageComponent },
  { path: 'create-risk/select-risk-type', component: SelectRiskTypeComponent },
  { path: '**', component: PageNotFoundComponent },
];

export { routes };

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
