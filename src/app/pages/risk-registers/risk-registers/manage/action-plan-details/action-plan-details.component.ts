import { CommonModule, Location } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
  FormArray,
  ReactiveFormsModule,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatNativeDateModule } from '@angular/material/core';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { Router } from '@angular/router';
import { modalService } from 'src/app/services/modal/modal.service';
import { riskRegistersService } from 'src/app/services/pages/risk-registers/risk-registers.service';
import { MatDialog } from '@angular/material/dialog';
import { ManageActionPlanComponent } from './manage-action-plan/manage-action-plan.component';
import { dateUtilsService } from 'src/app/services/dateUtils/dateUtils.service';
import { fileUtilsService } from 'src/app/services/fileUtils/fileUtils.service';
import { MatMenuModule } from '@angular/material/menu';
 
export const MY_FORMATS = {
  parse: {
    dateInput: 'YYYY-MM-DD',
  },
  display: {
    dateInput: 'DD/MM/YYYY',
    monthYearLabel: 'YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'YYYY',
  },
};

@Component({
  selector: 'app-action-plan-details',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatIconModule,
    MatSelectModule,
    MatRadioModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatCheckboxModule,
    MatTooltipModule,
    MatMenuModule
  ],
  templateUrl: './action-plan-details.component.html',
  styleUrl: './action-plan-details.component.css'
})
export class ActionPlanDetailsComponent {

  @Output() nextTab = new EventEmitter<void>();
  @Output() previousTab = new EventEmitter<void>();
  @Output() goToTab = new EventEmitter<number>();

  constructor(
    private FormBuilder: FormBuilder,
    private modal: modalService,
    private router: Router,
    private dialog: MatDialog,
    private location: Location,
    private riskRegistersService: riskRegistersService,
    public dateUtilsService: dateUtilsService,
    public fileUtilsService: fileUtilsService
  ) {}

  isDisabled: boolean = false;


  // Table columns
  displayedColumns: string[] = [
    'milestone', 
    'raci', 
    'startDate',
    'dueDate',
    'completionRate',
    'supportingDocument',
    'actions', 
  ];

  actionPlanList:any = [];

  formatRaciTooltip(raciList: any[]): string {
    if (!raciList || raciList.length === 0) {
      return 'No RACI assigned';
    }
    return raciList.map((raci, index) => 
      `${index + 1}. ${raci.type}: ${raci.owner}`
    ).join('\n');
  }

  addNewItem(){
    const dialogRef = this.dialog.open(ManageActionPlanComponent, {
          data: {
            id: '',
          },
          panelClass: 'modal-md',
          autoFocus: false,
          restoreFocus: false
      });
      dialogRef.afterClosed().subscribe((r: any) => {
        if (r && r.isConfirmed) {
          console.log('New Control: ', r.formData);
          let id = this.actionPlanList.length + 1;
          r.formData['id'] = id;
          this.actionPlanList = [...this.actionPlanList, r.formData];
          console.log('actionPlanList: ', this.actionPlanList);
        }
      });
  }

  updateItem(index: number){
    let r = this.actionPlanList[index];
    const dialogRef = this.dialog.open(ManageActionPlanComponent, {
      data: r,
      panelClass: 'modal-md',
      autoFocus: false,
      restoreFocus: false
    });
    dialogRef.afterClosed().subscribe((r: any) => {
      if (r && r.isConfirmed) {
        console.log('Updated Action Plan: ', r.formData);
        this.actionPlanList = this.actionPlanList.map((item: any, i: number) => 
          i === index ? { ...item, ...r.formData } : item
        );
        console.log('actionPlanList: ', this.actionPlanList);
      }
    });
  }

  // calculates the average of all milestone completion rates using the formula: (M1% + M2% + ...) / total number of milestones.
  getAverage(){
    if (this.actionPlanList.length === 0) {
      return 0
    };
    return this.actionPlanList.reduce((acc: number, item: any) => acc + item.completionRate, 0) / this.actionPlanList.length;
  }

  getAverageStatus(){
    let average = this.getAverage();
    if(average === 0) {
      return 'Not Started';
    } else if (average >= 1 && average <= 25) {
      return 'Just started';
    } else if (average >= 26 && average <= 75) {
      return 'In Progress';
    } else if (average >= 76 && average <= 99) {
      return 'Almost Complete';
    } else if (average === 100) {
      return 'Completed';
    } else {
      return 'No status / % completion feedback provided (NF)';
    }
  }

  getAverageStatusClass(){
    let average = this.getAverage();
    if(average === 0) {
      return 'status-not-started';
    } else if (average >= 1 && average <= 25) {
      return 'status-just-started';
    } else if (average >= 26 && average <= 75) {
      return 'status-in-progress';
    } else if (average >= 76 && average <= 99) {
      return 'status-almost-complete';
    } else if (average === 100) {
      return 'status-completed';
    } else {
      return 'status-no-feedback';
    }
  }

  goBack(){
    this.location.back();
  }
  
  goNext() {
    if(this.actionPlanList.length > 0) {

      let newData = {
        "actionPlanList": this.actionPlanList
      }
      this.riskRegistersService.riskRegisterData['actionPlanDetails'] = newData;
      this.nextTab.emit();


      console.log('Action Plan Details: ', this.riskRegistersService.riskRegisterData['actionPlanDetails']['actionPlanList']);
      return;
    }
   
    this.modal.openFeedbackModal('Controls are required fields', 'fa-light fa-circle-exclamation text-primary');
  }


  setControlData(){
    let actionPlanDetails = this.riskRegistersService.riskRegisterData['actionPlanDetails'];
    this.actionPlanList = actionPlanDetails?.actionPlanList || [];
  }

  ngOnInit(): void {
    this.setControlData();

  }
}
