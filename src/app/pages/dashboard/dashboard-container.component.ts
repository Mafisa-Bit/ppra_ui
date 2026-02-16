import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { userService } from 'src/app/services/user/user.service';
import { RiskChampionDashboardComponent } from './risk-champion/dashboard.component';
import { ExecutiveDashboardComponent } from './executive/dashboard.component';

@Component({
  selector: 'app-dashboard-container',
  standalone: true,
  imports: [
    CommonModule,
    RiskChampionDashboardComponent,
    ExecutiveDashboardComponent
  ],
  templateUrl: './dashboard-container.component.html',
  styleUrl: './dashboard-container.component.css'
})
export class DashboardContainerComponent {
  constructor(public userService: userService) {}
}
