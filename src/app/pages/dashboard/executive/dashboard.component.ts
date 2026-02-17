import { CommonModule } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatRippleModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { ChartModule } from 'angular-highcharts';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { userService } from 'src/app/services/user/user.service';
import { modalService } from 'src/app/services/modal/modal.service';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatMenuModule, MatMenuTrigger } from '@angular/material/menu';
import { storeService } from 'src/app/services/store-service/store.service';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { ReactiveFormsModule } from '@angular/forms';
import { riskRegistersService } from 'src/app/services/pages/risk-registers/risk-registers.service';
import { IncidentsService } from 'src/app/services/pages/risk-registers/incidents-registers.service';
import { EmergingRiskService } from 'src/app/services/pages/risk-registers/emerging-risk.service';
import { annualPerformancePlanService } from 'src/app/services/pages/annual-performance-plan/annual-performance-plan.service';
@Component({
  selector: 'app-executive-dashboard',
standalone: true,
imports: [
    RouterModule,
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatRippleModule,
    MatTooltipModule,
    ChartModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatTooltipModule,
    MatInputModule, 
    MatFormFieldModule, 
    MatSelectModule,
    MatDialogModule, 
    ReactiveFormsModule,
    MatMenuModule
],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class ExecutiveDashboardComponent {
  @ViewChild('filterTrigger') filterMenuTrigger!: MatMenuTrigger;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private dialog: MatDialog,
    public userService: userService,
    private modal: modalService,
    public riskRegistersService: riskRegistersService,
    public incidentService: IncidentsService,
    public emergingRiskService: EmergingRiskService,
    public annualPlanService: annualPerformancePlanService
  ) {}



  // Table columns
  displayedColumns: string[] = [
    'riskId',
    'riskTitle', 
    'riskCategory', 
    'annualPerformancePlan',
    'riskInheritant',
    'riskResidual',
    'owner',
    'status',
    'dateCreated',
    'actions', 
  ];
  getRiskRegisterList() {
    return this.riskRegistersService.riskRegisterList;
  }

  getAssessmentTotalScore(likelihoodValue: number, impactValue: number): number {
    return Number(likelihoodValue) * Number(impactValue);
  }


  applyFilter() {
    // Implement filtering logic here, e.g., filter the data source of the table
    
    // Close the filter menu
    if (this.filterMenuTrigger) {
      this.filterMenuTrigger.closeMenu();
    }
  }

  ngOnInit(): void {
    // Initialize any data or state here
  }
}
