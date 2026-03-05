import { CommonModule, Location } from '@angular/common';
import { Component, EventEmitter, Output, OnInit, ViewChild, Injectable } from '@angular/core';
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
import { MatNativeDateModule, MAT_DATE_FORMATS, DateAdapter, NativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialog } from '@angular/material/dialog';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { dateUtilsService } from 'src/app/services/dateUtils/dateUtils.service';
import { modalService } from 'src/app/services/modal/modal.service';
import { ManageStrategicOutcomeComponent } from './manage-strategic-outcome/manage-strategic-outcome.component';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { ProgrammesService } from 'src/app/services/store-service/programmes/programmes.service';
import { FinancialYearsService } from 'src/app/services/store-service/finacial-years/financial-years.service';
import { StrategicPlanService } from 'src/app/services/pages/strategic-plan/strategic-plan.service';
import { BusinessUnitsService } from 'src/app/services/store-service/business-units/business-units.service';

export const MY_FORMATS = {
  parse: {
    dateInput: 'YYYY',
  },
  display: {
    dateInput: 'YYYY',
    monthYearLabel: 'YYYY',
    dateA11yLabel: 'YYYY',
    monthYearA11yLabel: 'YYYY',
  },
};

@Injectable()
export class YearOnlyDateAdapter extends NativeDateAdapter {
  override format(date: Date, displayFormat: Object): string {
    if (displayFormat === 'YYYY') {
      return date.getFullYear().toString();
    }
    return super.format(date, displayFormat);
  }

  override parse(value: any): Date | null {
    const year = parseInt(value, 10);
    if (!isNaN(year)) {
      return new Date(year, 0, 1);
    }
    return super.parse(value);
  }
}

@Component({
  selector: 'app-strategic-plan-manage',
  standalone: true,
  imports: [
    RouterModule,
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
    MatCheckboxModule,
    MatExpansionModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
  ],
  providers: [
    { provide: MAT_DATE_FORMATS, useValue: MY_FORMATS },
    { provide: DateAdapter, useClass: YearOnlyDateAdapter }
  ],
  templateUrl: './strategic-plan-manage.component.html',
  styleUrl: './strategic-plan-manage.component.css'
})
export class StrategicPlanManageComponent {

  constructor(
      private FormBuilder: FormBuilder,
      private modal: modalService,
      private router: Router,
      private dialog: MatDialog,
      private location: Location,
      private route: ActivatedRoute,
      private strategicPlanService: StrategicPlanService,
      private dateUtilsService: dateUtilsService,
      public financialYearsService: FinancialYearsService,
      public businessUnitsService: BusinessUnitsService
    
  ) {}

  isDisabled: boolean = false;

   // Table columns
  displayedColumns: string[] = [
    'id',
    'strategicGoal', 
    'goalStatement', 
    'goalOwner',
    'actions', 
  ];

  strategicOutcomeList:any = [];

  form!: FormGroup;
  initFormGroup() {
    this.strategicOutcomeList = [];
    let isFinancialYearFieldDisabled = false;
    let formData = this.strategicPlanService.strategicPlanList.find((o: any) => o.id.toString() == this.getId().toString());
    if(formData !== undefined){
      this.strategicOutcomeList = formData.strategicOutcomeList;
      isFinancialYearFieldDisabled = true;
    }
    
    // Convert year number back to Date object for datepicker
    let startDateValue:any = '';
    if (formData?.financialYearStart) {
      startDateValue = new Date(formData.financialYearStart, 0, 1);
    }
    
    this.form = this.FormBuilder.group({
      financialYearStart: new FormControl({value: startDateValue, disabled: false }, [Validators.required]),
      financialYearEnd: new FormControl({value: formData?.financialYearEnd || '', disabled: true }, [Validators.required]),
    });

    // Subscribe to financialYearStart changes to autopopulate financialYearEnd (5-year plan)
    this.form.get('financialYearStart')?.valueChanges.subscribe((startDate: Date) => {
      if (startDate) {
        const startYear = new Date(startDate).getFullYear();
        const endYear = startYear + 5;
        
        this.form.get('financialYearEnd')?.setValue(endYear, { emitEvent: false });
      }
    });
  }

  // handleFinancialYear(value: any){
  //     // Check if strategic plan for the selected financial year already exists
  //     let existingPlan = this.strategicPlanService.strategicPlanList.find((plan: any) => plan.financialYear === value);
  //     if(existingPlan){
  //       let dialogRef = this.modal.openConfirmationModal('A strategic plan for the selected financial year already exists, do you want to edit the existing plan?');
  //       dialogRef.afterClosed().subscribe((r: any) => {
  //         if(r && r.isConfirmed){
  //           this.router.navigate(['/planning/strategic-plans/manage'], { queryParams: { id: existingPlan.id }, replaceUrl: true });

  //           setTimeout(() => {
  //             this.initFormGroup();
  //           }, 200);
  //         } else {
  //           this.form.get('financialYear')?.setValue('');
  //         }
  //       });
  //       return;
  //     }
  //     this.router.navigate(['/planning/strategic-plans/manage'], {replaceUrl: true});
  //     this.strategicOutcomeList = []
  // }
 
  addNewItem(){
    const dialogRef = this.dialog.open(ManageStrategicOutcomeComponent, {
          data: {
            id: '',
          },
          panelClass: 'modal-md',
          autoFocus: false,
      });
      dialogRef.afterClosed().subscribe((r: any) => {
        if (r && r.isConfirmed) {
          console.log('New Control: ', r.formData);
          let id = this.strategicOutcomeList.length + 1;
          r.formData['id'] = id;
          r.formData['uniqueId'] = this.generateUniqueGoalId();
          this.strategicOutcomeList = [...this.strategicOutcomeList, r.formData];
          console.log('strategicOutcomeList: ', this.strategicOutcomeList);
        }
      });
  }

  updateItem(index: number){
    let r = this.strategicOutcomeList[index];
    const dialogRef = this.dialog.open(ManageStrategicOutcomeComponent, {
      data: r,
      panelClass: 'modal-md',
      autoFocus: false,
    });
    dialogRef.afterClosed().subscribe((r: any) => {
      if (r && r.isConfirmed) {
        console.log('Updated Control: ', r.formData);
        this.strategicOutcomeList = this.strategicOutcomeList.map((item: any, i: number) => 
          i === index ? { ...item, ...r.formData } : item
        );
        console.log('strategicOutcomeList: ', this.strategicOutcomeList);
      }
    });
  }

  

  getId():string{
    let id = this.route.snapshot.queryParams['id'];
    if (id === undefined || id === null) {
      return '';
    }
    return id;
  }
      getReference():string{
      let id = this.getId();
      let data = this.strategicPlanService.strategicPlanList.find((o: any) => o.id.toString() == id.toString());
      if(data && data.strategicPlanId){
        return "Ref No: " +  data.strategicPlanId;
      } 
      return '';
    }

  generateUniqueGoalId(): string {
    const currentYear = this.form.value.financialYear ? this.financialYearsService.getFinancialYearDataById(this.form.value.financialYear).name : '';
    const sequentialNumber = (this.strategicOutcomeList.length + 1).toString().padStart(3, '0');
    return `G${sequentialNumber}-${currentYear}`;
  }

  chosenYearHandler(normalizedYear: Date, datepicker: any) {
    const ctrlValue = new Date(normalizedYear);
    this.form.get('financialYearStart')?.setValue(ctrlValue);
    datepicker.close();
  }


  goBack(){
    this.location.back();
  }

  saveForm(){

    if(!this.form.valid){   
       this.modal.openFeedbackModal('Complete all required fields', 'fa-light fa-circle-exclamation text-primary');
       return;
    }

    if(this.strategicOutcomeList.length == 0){
        this.modal.openFeedbackModal('Add at least one strategic outcome', 'fa-light fa-circle-exclamation text-primary');
        return;
    }
      
    // Add item
    if(this.getId() === ''){
  
      let newData = this.form.getRawValue();
      newData['financialYearStart'] = new Date(this.form.getRawValue().financialYearStart).getFullYear();
      let newId = this.strategicPlanService.strategicPlanList.length + 1;
      newData['id'] =  newId;
      newData['strategicPlanId'] = 'SP-00-' + newId;
      newData['strategicOutcomeList'] = this.strategicOutcomeList;
      newData['dateCreated'] = this.dateUtilsService.getCurrentDate();

      console.log('Payload: ', newData);
      this.strategicPlanService.strategicPlanList.push(newData);

      let dialogRef =  this.modal.openFeedbackModal(`You have successfully created the strategic plan`, 'fa-light fa-circle-check text-primary');
      dialogRef.afterClosed().subscribe((r: any) => {
        this.router.navigate(['/planning/strategic-plans']);
      });


      return;
    }



    // Update existing item
    this.strategicPlanService.strategicPlanList = this.strategicPlanService.strategicPlanList.map((o: any) => {
      if(o.id.toString() == this.getId().toString()){
        let updatedData = this.form.getRawValue();
        updatedData['financialYearStart'] = new Date(this.form.getRawValue().financialYearStart).getFullYear();
        updatedData['strategicOutcomeList'] = this.strategicOutcomeList;
        return { ...o, ...updatedData };
      }
      return o;
    });
    let dialogRef =  this.modal.openFeedbackModal(`You have successfully updated the strategic plan`, 'fa-light fa-circle-check text-primary');
    dialogRef.afterClosed().subscribe((r: any) => {
      this.router.navigate(['/planning/strategic-plans']);
    });
  }

  ngOnInit() {
    this.initFormGroup();
  }
}
