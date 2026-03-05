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
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Router, RouterModule } from '@angular/router';
import { modalService } from 'src/app/services/modal/modal.service';
import { annualPerformancePlanService } from 'src/app/services/pages/annual-performance-plan/annual-performance-plan.service';
import { riskRegistersService } from 'src/app/services/pages/risk-registers/risk-registers.service';
import { StrategicPlanService } from 'src/app/services/pages/strategic-plan/strategic-plan.service';
import { BusinessUnitsService } from 'src/app/services/store-service/business-units/business-units.service';
import { FinancialYearsService } from 'src/app/services/store-service/finacial-years/financial-years.service';
import { RiskCategoriesService } from 'src/app/services/store-service/risk-categories/risk-categories.service';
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
  selector: 'app-definition-details',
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
    MatTooltipModule
  ],
  templateUrl: './definition-details.component.html',
  styleUrl: './definition-details.component.css'
})
export class DefinitionDetailsComponent {

  @Output() nextTab = new EventEmitter<void>();
  @Output() previousTab = new EventEmitter<void>();
  @Output() goToTab = new EventEmitter<number>();

  constructor(
    private FormBuilder: FormBuilder,
    private modal: modalService,
    private router: Router,
    private location: Location,
    private riskRegistersService: riskRegistersService,
    public annualPerformancePlanService: annualPerformancePlanService,
    public strategicPlanService: StrategicPlanService,
    public businessUnitsService: BusinessUnitsService,
    public financialYearsService: FinancialYearsService,
    public riskCategoriesService: RiskCategoriesService
  ) {}

  isDisabled: boolean = false;

  appList: any = [];

  form: any;
  initFormGroup() {
    let definitionDetails = this.riskRegistersService.riskRegisterData['definitionDetails'];
    this.form = this.FormBuilder.group({
      strategicPlan: new FormControl(definitionDetails?.strategicPlan || '', [Validators.nullValidator]),
      annualPerformancePlan: new FormControl(definitionDetails?.annualPerformancePlan || '', [Validators.nullValidator]),
      businessUnit: new FormControl(definitionDetails?.businessUnit || '', [Validators.nullValidator]),
      riskTitle: new FormControl(definitionDetails?.riskTitle || '', [Validators.nullValidator]),
      riskCategory: new FormControl(definitionDetails?.riskCategory || '', [Validators.nullValidator]),
      owner: new FormControl({value: definitionDetails?.owner || '', disabled: true}, [Validators.nullValidator]),
      riskStatement: new FormControl(definitionDetails?.riskStatement || '', [Validators.nullValidator]),
      rootCauses: new FormControl(definitionDetails?.rootCauses || '', [Validators.nullValidator]),
      consequences: new FormControl(definitionDetails?.consequences || '', [Validators.nullValidator]),
    });

    // Subscribe to businessUnit changes to auto-populate owner
    this.form.get('businessUnit')?.valueChanges.subscribe((businessUnitId: number) => {
      if (businessUnitId) {
        const businessUnitData = this.businessUnitsService.getBusinessUnitDataById(businessUnitId);
        if (businessUnitData && businessUnitData.riskOwner) {
          this.form.get('owner')?.setValue(businessUnitData.riskOwner, { emitEvent: false });
        }
      }
    });
  }

  handleStrategicPlanSelect(value: any){
    let selectedApp = value;
    let item = this.getAnnualPerformancePlanByStrategicPlanId(selectedApp);
    if(item){
      this.form.get('annualPerformancePlan').setValue(item.id);
    } else {
      let dialogRef = this.modal.openFeedbackModal('No annual performance plan found for the selected strategic plan', 'fa-light fa-circle-exclamation text-primary');
      dialogRef.afterClosed().subscribe((r: any) => {
        this.form.get('annualPerformancePlan').setValue('');
      });
    }
  }

  getAnnualPerformancePlanByStrategicPlanId(strategicPlanId: number){
    let item = this.annualPerformancePlanService.annualPerformancePlanList.find((o: any) => o.strategicPlanId === strategicPlanId);
    return item;
  }
  getAnnualPerformancePlanListByStrategicPlanId(strategicPlanId: number){
    return this.annualPerformancePlanService.annualPerformancePlanList.filter((o: any) => o.strategicPlanId === strategicPlanId);
  }

  goBack(){
    this.location.back();
  }
  
  goNext() {
    console.log('Definition Details: ', this.form.getRawValue());
    if (this.form.valid) {
      this.riskRegistersService.riskRegisterData['definitionDetails'] = this.form.getRawValue();
      this.nextTab.emit();
      return;
    }
    this.modal.openFeedbackModal('Complete all required fields', 'fa-light fa-circle-exclamation text-primary');
  }


  

  ngOnInit(): void {
    this.initFormGroup();
    this.appList = this.annualPerformancePlanService.annualPerformancePlanList.map((o: any) => {
      return {
        id: o.id,
        planId: o.planId,
        outputIndicator: o.outputIndicator,
        annualTarget: o.annualTarget
      }
    });
  }
}
