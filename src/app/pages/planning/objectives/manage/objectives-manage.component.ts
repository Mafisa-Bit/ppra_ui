import { CommonModule, Location } from '@angular/common';
import { Component, EventEmitter, Output, OnInit, ViewChild } from '@angular/core';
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
import { ObjectivesService } from 'src/app/services/pages/objectives/objectives.service';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { ProgrammesService } from 'src/app/services/store-service/programmes/programmes.service';
import { FinancialYearsService } from 'src/app/services/store-service/finacial-years/financial-years.service';
import { StrategicPlanService } from 'src/app/services/pages/strategic-plan/strategic-plan.service';
import { BusinessUnitsService } from 'src/app/services/store-service/business-units/business-units.service';
import { userService } from 'src/app/services/user/user.service';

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
  selector: 'app-objectives-manage',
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
  templateUrl: './objectives-manage.component.html',
  styleUrl: './objectives-manage.component.css'
})
export class ObjectivesManageComponent {

  constructor(
      private FormBuilder: FormBuilder,
      private modal: modalService,
      private router: Router,
      private dialog: MatDialog,
      private location: Location,
      private route: ActivatedRoute,
      private objectivesService: ObjectivesService,
      private dateUtilsService: dateUtilsService,
      public programmesService: ProgrammesService,
      public financialYearsService: FinancialYearsService,
      public strategicPlanService: StrategicPlanService,
      public businessUnitsService: BusinessUnitsService,
      private userService: userService
  ) {}

  isDisabled: boolean = false;


  form!: FormGroup;
  initFormGroup() {
    let formData = this.objectivesService.objectiveList.find((o: any) => o.id.toString() == this.getId().toString());

    if(formData){
      this.isDisabled = formData.locked;
    }
    if(!this.userService.isStrategy()){
      this.isDisabled = true;
    }
    this.form = this.FormBuilder.group({
      strategicPlan: new FormControl({value: formData?.strategicPlan || '', disabled: this.isDisabled }, [Validators.required]),
      goal: new FormControl({value: formData?.goal || '', disabled: this.isDisabled }, [Validators.required]),
      objectiveHeading: new FormControl({value: formData?.objectiveHeading || '', disabled: this.isDisabled }, [Validators.required]),
      objectiveDescription: new FormControl({value: formData?.objectiveDescription || '', disabled: this.isDisabled }, [Validators.required]),
      goalOwner: new FormControl({value: formData?.goalOwner || '', disabled: this.isDisabled }, [Validators.required]),
    });

  
  }

  getGoalList(){
    let strategicPlanId = this.form?.get('strategicPlan')?.value;
    let strategicPlanData = this.strategicPlanService.strategicPlanList.find((s: any) => s.id.toString() === strategicPlanId.toString());
    if(strategicPlanData){
      return strategicPlanData.strategicOutcomeList || [];
    }
    return [];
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


  

  getId():string{
    let id = this.route.snapshot.queryParams['id'];
    if (id === undefined || id === null) {
      return '';
    }
    return id;
  }

  getReference():string{
    let id = this.getId();
    let data = this.objectivesService.objectiveList.find((o: any) => o.id.toString() == id.toString());
    if(data && data.objectiveId){
      return "Ref No: " +  data.objectiveId;
    } 
    return '';
  }


  goBack(){
    this.location.back();
  }

  saveForm(){

    if(!this.form.valid){   
       this.modal.openFeedbackModal('Complete all required fields', 'fa-light fa-circle-exclamation text-primary');
       return;
    }

    // Add item
    if(this.getId() === ''){
  
      // Check if strategic plan for the selected financial year already exists
      let existingPlan = this.objectivesService.objectiveList.find((o: any) => o.financialYear === this.form.value.financialYear);
    
      let newData = this.form.getRawValue();
      let newId = this.objectivesService.objectiveList.length + 1;
      newData['id'] =  newId;
      newData['objectiveId'] = 'SOP-00-' + newId;
      newData['locked'] = true;
      newData['dateCreated'] = this.dateUtilsService.getCurrentDate();

      console.log('Payload: ', newData);
      this.objectivesService.objectiveList.push(newData);

      let dialogRef =  this.modal.openFeedbackModal(`You have successfully created the objective`, 'fa-light fa-circle-check text-primary');
      dialogRef.afterClosed().subscribe((r: any) => {
        this.router.navigate(['/planning/objectives']);
      });


      return;
    }

    // Update existing item
    this.objectivesService.objectiveList = this.objectivesService.objectiveList.map((o: any) => {
      if(o.id.toString() == this.getId().toString()){
        let updatedData = this.form.getRawValue();
        updatedData['locked'] = true;
        return { ...o, ...updatedData };
      }
      return o;
    });
    let dialogRef =  this.modal.openFeedbackModal(`You have successfully updated the objective`, 'fa-light fa-circle-check text-primary');
    dialogRef.afterClosed().subscribe((r: any) => {
      this.router.navigate(['/planning/objectives']);
    });
  }

  ngOnInit() {
    this.initFormGroup();
  }
}
