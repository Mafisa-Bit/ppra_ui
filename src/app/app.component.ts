import { Component } from '@angular/core';
import { sideMenuService } from './services/sidemenu/sidemenu.service';
import { footerService } from './services/footer/footer.service';
import { navigationService } from './services/navigation/navigation.service';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FooterComponent } from './core/footer/footer.component';
import { SideMenuComponent } from './core/side-menu/side-menu.component';
import { NavigationComponent } from './core/navigation/navigation.component';
import { userService } from './services/user/user.service';
import { StrategicPlanService } from './services/pages/strategic-plan/strategic-plan.service';
import { ObjectivesService } from './services/pages/objectives/objectives.service';
import { annualPerformancePlanService } from './services/pages/annual-performance-plan/annual-performance-plan.service';
import { riskRegistersService } from './services/pages/risk-registers/risk-registers.service';
import { IncidentsService } from './services/pages/risk-registers/incidents-registers.service';
import { EmergingRiskService } from './services/pages/risk-registers/emerging-risk.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    NavigationComponent,
    SideMenuComponent,
    FooterComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Intranet';
  constructor(
    public navigationService: navigationService,
    public sideMenuService: sideMenuService,
    public footerService: footerService,
    private userService: userService,
    private router: Router,
    private strategicPlanService: StrategicPlanService,
    private objectivesService: ObjectivesService,
    private annualPerformancePlanService: annualPerformancePlanService,
    private riskRegisterService: riskRegistersService,
    private incidentsService: IncidentsService,
    private emergingRiskService: EmergingRiskService
  ) {}


  redirectToLogin() {
    // Logic to redirect to login page
    if(!this.userService.isRiskChampion() && !this.userService.isExecutive() && !this.userService.isStrategy()){ 
      this.router.navigate(['/auth']);
    }
  }
  
  ngOnInit() {
    this.redirectToLogin();
    if (this.userService.getAccessToken()) {
      this.userService.loadCurrentUser().subscribe({ error: () => this.userService.clearUserData() });
    }
    this.strategicPlanService.loadStrategicPlans().subscribe();
    this.objectivesService.loadObjectives().subscribe();
    this.annualPerformancePlanService.loadAnnualPerformancePlans().subscribe();
    this.riskRegisterService.loadRiskRegisters().subscribe();
    this.incidentsService.loadIncidents().subscribe();
    this.emergingRiskService.loadEmergingRisks().subscribe();
   
  }
}
