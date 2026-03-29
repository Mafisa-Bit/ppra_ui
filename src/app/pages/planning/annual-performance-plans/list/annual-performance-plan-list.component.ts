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
import { StrategicPlanService } from 'src/app/services/pages/strategic-plan/strategic-plan.service';
import { RatingsService } from 'src/app/services/ratings/ratings.service';
import { FinancialYearsService } from 'src/app/services/store-service/finacial-years/financial-years.service';
import { userService } from 'src/app/services/user/user.service';

@Component({
  selector: 'app-annual-performance-plan-list',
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
  templateUrl: './annual-performance-plan-list.component.html',
  styleUrl: './annual-performance-plan-list.component.css'
})
export class AnnualPerformancePlanListComponent {
constructor(
    private router: Router,
    public userService: userService,
    private modal: modalService,
    private annualPerformancePlanService: annualPerformancePlanService,
    public ratingsService: RatingsService,
    public financialYearsService: FinancialYearsService,
    private dialog: MatDialog,
    public strategicPlanService: StrategicPlanService
  ) {}


  // Table columns
  displayedColumns: string[] = [
    'id',
    'financialYear', 
    'strategicPlan',
    'dateCreated',
    'actions', 
  ];
  
  getAnnualPerformancePlanList(){
    return this.annualPerformancePlanService.annualPerformancePlanList;
  }

  getFinancialYearData(id: number){
    let strategicPlanData = this.strategicPlanService.getStrategicPlanDataById(id);
    return strategicPlanData?.financialYearStart + ' - ' + strategicPlanData?.financialYearEnd || '';
  }

  lockRecord(x: any){
    const completeToggle = () => {
      this.annualPerformancePlanService.toggleLock(x).subscribe({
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
    this.annualPerformancePlanService.loadAnnualPerformancePlans().subscribe();
  }
}
