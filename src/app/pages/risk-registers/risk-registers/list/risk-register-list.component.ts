import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSelectModule } from '@angular/material/select';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Router, RouterModule } from '@angular/router';
import { ReasonForEditComponent } from 'src/app/core/modals/reason-for-edit/reason-for-edit.component';
import { modalService } from 'src/app/services/modal/modal.service';
import { annualPerformancePlanService } from 'src/app/services/pages/annual-performance-plan/annual-performance-plan.service';
import { riskRegistersService } from 'src/app/services/pages/risk-registers/risk-registers.service';
import { StrategicPlanService } from 'src/app/services/pages/strategic-plan/strategic-plan.service';
import { RatingsService } from 'src/app/services/ratings/ratings.service';
import { RiskCategoriesService } from 'src/app/services/store-service/risk-categories/risk-categories.service';
import { userService } from 'src/app/services/user/user.service';

@Component({
  selector: 'app-risk-register-list',
  standalone: true,
  imports: [
    RouterModule,
    CommonModule,
    MatButtonModule,
    MatIcon,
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
  templateUrl: './risk-register-list.component.html',
  styleUrl: './risk-register-list.component.css'
})
export class RiskRegisterListComponent {
constructor(
    private router: Router,
    public userService: userService,
    private modal: modalService,
    private dialog: MatDialog,
    private riskRegisterService: riskRegistersService,
    private annualPerformancePlanService: annualPerformancePlanService,
    public ratingsService: RatingsService,
    public riskCategoriesService: RiskCategoriesService,
    public strategicPlanService: StrategicPlanService,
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
    // 'dateCreated',
    'actions', 
  ];
  getRiskRegisterList(){
    return this.riskRegisterService.riskRegisterList;
  }


  getAssessmentTotalScore(likelihoodValue: number, impactValue: number): number {
    return Number(likelihoodValue) * Number(impactValue);
  }
  getAnnualPerformancePlanByStrategicPlanId(strategicPlanId: number){
    let item = this.annualPerformancePlanService.annualPerformancePlanList.find((o: any) => o.strategicPlanId === strategicPlanId);
    return item;
  }

  lockRecord(x: any){
    const completeToggle = () => {
      this.riskRegisterService.toggleLock(x).subscribe({
        next: (updated: any) => {
          this.modal.openFeedbackModal(updated.locked ? 'Successfully locked the record' : 'Successfully unlocked the record', updated.locked ? 'fa-light fa-light fa-lock-keyhole text-primary' : 'fa-light fa-light fa-unlock-keyhole text-primary');
        }
      });
    };
    if(!x.locked){
      completeToggle();
      return;
    }
    const dialogRef = this.dialog.open(ReasonForEditComponent, { data: {}, panelClass: 'modal-md', autoFocus: false, restoreFocus: false });
    dialogRef.afterClosed().subscribe((r: any) => { if(r.isConfirmed){ completeToggle(); } });
  }



  applyFilter(){

  }

  ngOnInit() {
    this.riskRegisterService.loadRiskRegisters().subscribe();
  }
}
