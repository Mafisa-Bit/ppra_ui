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
import { MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { TextFieldModule } from '@angular/cdk/text-field';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { dateUtilsService } from 'src/app/services/dateUtils/dateUtils.service';
import { modalService } from 'src/app/services/modal/modal.service';
import { ProgrammesService } from 'src/app/services/store-service/programmes/programmes.service';
import { FinancialYearsService } from 'src/app/services/store-service/finacial-years/financial-years.service';
import { StrategicPlanService } from 'src/app/services/pages/strategic-plan/strategic-plan.service';
import { BusinessUnitsService } from 'src/app/services/store-service/business-units/business-units.service';
import { userService } from 'src/app/services/user/user.service';

export const MY_FORMATS = {
  parse: {
    dateInput: 'DD/MM/YYYY',
  },
  display: {
    dateInput: 'DD/MM/YYYY',
    monthYearLabel: 'YYYY',
    dateA11yLabel: 'DD/MM/YYYY',
    monthYearA11yLabel: 'YYYY',
  },
};

@Injectable()
export class CustomDateAdapter extends NativeDateAdapter {
  override format(date: Date, displayFormat: Object): string {
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    return `${day.toString().padStart(2, '0')}/${month.toString().padStart(2, '0')}/${year}`;
  }

  override parse(value: any): Date | null {
    if (typeof value === 'string') {
      const parts = value.split('/');
      if (parts.length === 3) {
        const day = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10) - 1;
        const year = parseInt(parts[2], 10);
        return new Date(year, month, day);
      }
    }
    return null;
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
    TextFieldModule,
  ],
  providers: [
    { provide: MAT_DATE_FORMATS, useValue: MY_FORMATS },
    { provide: DateAdapter, useClass: CustomDateAdapter },
  ],
  templateUrl: './strategic-plan-manage.component.html',
  styleUrl: './strategic-plan-manage.component.css'
})
export class StrategicPlanManageComponent {

  constructor(
      private FormBuilder: FormBuilder,
      private modal: modalService,
      private router: Router,
      private location: Location,
      private route: ActivatedRoute,
      private strategicPlanService: StrategicPlanService,
      private dateUtilsService: dateUtilsService,
      private userService: userService,
      public financialYearsService: FinancialYearsService,
      public businessUnitsService: BusinessUnitsService
    
  ) {}

  @ViewChild('containerElement') containerElement: any;

  isDisabled: boolean = false;

  strategicOutcomeList:any = [];

  form!: FormGroup;
  initFormGroup() {
    this.strategicOutcomeList = [];
    let isFinancialYearFieldDisabled = false;
    let formData = this.strategicPlanService.strategicPlanList.find((o: any) => o.id.toString() == this.getId().toString());
    if(formData !== undefined){
      this.strategicOutcomeList = formData.strategicOutcomeList;
      isFinancialYearFieldDisabled = true;

      this.isDisabled = formData.locked;
    }

    if(!this.userService.isStrategy()){
      this.isDisabled = true;
    }
    
    // Convert financialYearStart from DD/MM/YYYY string to Date object for datepicker
    
    this.form = this.FormBuilder.group({
      financialYearStart: new FormControl({value: formData?.financialYearStart || '', disabled: this.isDisabled }, [Validators.required]),
      financialYearEnd: new FormControl({value: formData?.financialYearEnd || '', disabled: true }, [Validators.required]),
      strategicOutcomeList: this.FormBuilder.array(this.initAccordionFormBuilder()),
    });

    // Subscribe to financialYearStart changes to autopopulate financialYearEnd (5-year plan)
    this.form.get('financialYearStart')?.valueChanges.subscribe((startDate: Date) => {
      if (startDate) {
        const endDate = new Date(startDate);
        endDate.setFullYear(endDate.getFullYear() + 5);
        
        // Format as DD/MM/YYYY to match the display format
        const day = String(endDate.getDate()).padStart(2, '0');
        const month = String(endDate.getMonth() + 1).padStart(2, '0');
        const year = endDate.getFullYear();
        const formattedDate = `${day}/${month}/${year}`;
        
        this.form.patchValue({
          financialYearEnd: formattedDate
        });
      }
    });
  }

  // Initialise accordion validators
  initAccordionFormBuilder() {
    let list:any = [];
    for (var i = 0; i < this.strategicOutcomeList.length; i++) {
      let item = this.strategicOutcomeList[i];

      let accordion =  this.FormBuilder.group({
          strategicGoal: new FormControl({value: item.strategicGoal || '', disabled: this.isDisabled }, [Validators.required]),
          goalStatement: new FormControl({value: item.goalStatement || '', disabled: this.isDisabled }, [Validators.required]),
          goalOwner: new FormControl({value: item.goalOwner || '', disabled: this.isDisabled }, [Validators.required]),
          priority: new FormControl({value: item.priority || '', disabled: this.isDisabled }, [Validators.required]),
      });
      list.push(accordion);
    }
    return list;
  }

  // Single accordion list default validators
  getNewFormGroupField(){
    return this.FormBuilder.group({
      strategicGoal: new FormControl({ value: '', disabled: this.isDisabled }, [Validators.required]),
      goalStatement: new FormControl({ value: '', disabled: this.isDisabled }, [Validators.required]),
      goalOwner: new FormControl({ value: '', disabled: this.isDisabled }, [Validators.required]),
      priority: new FormControl({ value: '', disabled: this.isDisabled }, [Validators.required]),
    })
  }
 
  addNewItem(){
    if(this.isDisabled){
      return;
    }
    let id = this.strategicOutcomeList.length + 1;
    let uniqueId = this.generateUniqueGoalId();
    
    const newItem = {
      id: id,
      uniqueId: uniqueId,
      strategicGoal: '',
      goalStatement: '',
      goalOwner: '',
      priority: ''
    };
    
    this.strategicOutcomeList.push(newItem);

    const control = <FormArray>this.form.controls['strategicOutcomeList'];
    control.push(this.getNewFormGroupField());

    setTimeout(() => {
      let count = this.strategicOutcomeList.length;
      if (
        this.containerElement.nativeElement.querySelector('.itemCard' + count + ' mat-expansion-panel-header.mat-expanded') == null
      ) {
        (
          this.containerElement.nativeElement.querySelector('.itemCard' + count + ' mat-expansion-panel-header'
          ) as HTMLInputElement
        ).click();
      }
    }, 500);
  }

  deleteitem(index: any) {
    if(this.isDisabled){
      return;
    }
    this.strategicOutcomeList.splice(index, 1);
    (this.form.get('strategicOutcomeList') as FormArray).removeAt(index)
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
     let newData = this.form.getRawValue();
 
    // Format dates to YYYY-MM-DD
    newData.financialYearStart = this.dateUtilsService.getStandardDateFormat(newData.financialYearStart, false);
    newData.financialYearEnd = this.dateUtilsService.getStandardDateFormat(newData.financialYearEnd, false);

          
    let startYear = newData.financialYearStart.substring(2, 4)
    let endYear = newData.financialYearEnd.substring(2, 4);

    const sequentialNumber = (this.strategicOutcomeList.length + 1).toString().padStart(3, '0');
    return `G${sequentialNumber}-FY${startYear}/${endYear}`;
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

    // Sync form data to strategicOutcomeList before saving
    const formArrayData = this.form.getRawValue().strategicOutcomeList;
    this.strategicOutcomeList = this.strategicOutcomeList.map((item: any, index: number) => ({
      ...item,
      ...formArrayData[index]
    }));
      
    // Add item
    if(this.getId() === ''){
      let newId = this.strategicPlanService.strategicPlanList.length + 1;
      let newData = this.form.getRawValue();
 
      // Format dates to YYYY-MM-DD
      newData.financialYearStart = this.dateUtilsService.getStandardDateFormat(newData.financialYearStart, false);
      newData.financialYearEnd = this.dateUtilsService.getStandardDateFormat(newData.financialYearEnd, false);

           
      let startYear = newData.financialYearStart.substring(2, 4)
      let endYear = newData.financialYearEnd.substring(2, 4);
      let strategicPlanId = `SP-FY${startYear}/${endYear}`;

      newData['id'] =  newId;
      newData['strategicPlanId'] = strategicPlanId;
      newData['strategicOutcomeList'] = this.strategicOutcomeList;
      newData['locked'] = true;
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
        // Format dates to YYYY-MM-DD
        updatedData.financialYearStart = this.dateUtilsService.getStandardDateFormat(updatedData.financialYearStart, false);
        updatedData.financialYearEnd = this.dateUtilsService.getStandardDateFormat(updatedData.financialYearEnd, false);

            
        let startYear = updatedData.financialYearStart.substring(2, 4)
        let endYear = updatedData.financialYearEnd.substring(2, 4);
        let strategicPlanId = `SP-FY${startYear}/${endYear}`;
        updatedData['strategicPlanId'] = strategicPlanId;

        updatedData['strategicOutcomeList'] = this.strategicOutcomeList;
        updatedData['locked'] = true;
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
