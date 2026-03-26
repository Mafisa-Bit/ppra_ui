import { CommonModule, Location } from '@angular/common';
import { Component, EventEmitter, Output, DoCheck } from '@angular/core';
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
import { MatMenuModule } from '@angular/material/menu';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Router } from '@angular/router';
import { dateUtilsService } from 'src/app/services/dateUtils/dateUtils.service';
import { fileUtilsService } from 'src/app/services/fileUtils/fileUtils.service';
import { modalService } from 'src/app/services/modal/modal.service';
import { annualPerformancePlanService } from 'src/app/services/pages/annual-performance-plan/annual-performance-plan.service';
import { ObjectivesService } from 'src/app/services/pages/objectives/objectives.service';
import { riskRegistersService } from 'src/app/services/pages/risk-registers/risk-registers.service';
import { StrategicPlanService } from 'src/app/services/pages/strategic-plan/strategic-plan.service';
import { RatingsService } from 'src/app/services/ratings/ratings.service';
import { BusinessUnitsService } from 'src/app/services/store-service/business-units/business-units.service';
import { FinancialYearsService } from 'src/app/services/store-service/finacial-years/financial-years.service';
import { RiskCategoriesService } from 'src/app/services/store-service/risk-categories/risk-categories.service';
import { RiskControlFrequencesService } from 'src/app/services/store-service/risk-control-frequences/risk-control-frequences.service';
import { RiskControlTypesService } from 'src/app/services/store-service/risk-control-types/risk-control-types.service';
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
  selector: 'app-summary',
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
    MatCheckboxModule,
    MatTableModule,
    MatTooltipModule,
    MatMenuModule
  ],
  templateUrl: './summary.component.html',
  styleUrls: ['./summary.component.css']
})
export class SummaryComponent implements DoCheck {

  @Output() nextTab = new EventEmitter<void>();
  @Output() previousTab = new EventEmitter<void>();
  @Output() goToTab = new EventEmitter<number>();

  constructor(
    private FormBuilder: FormBuilder,
    private modal: modalService,
    private router: Router,
    private location: Location,
    public ratingsService: RatingsService,
    public userService: userService,
    public riskRegistersService: riskRegistersService,
    public fileUtilsService: fileUtilsService,
    public dateUtilsService: dateUtilsService,
    public strategicPlanService: StrategicPlanService,
    private annualPerformancePlanService: annualPerformancePlanService,
    private financialYearsService: FinancialYearsService,
    public objectivesService: ObjectivesService,
    public businessUnitsService: BusinessUnitsService,
    public frequenciesService: RiskControlFrequencesService,
    public riskControlTypesService: RiskControlTypesService,
    public riskCategoriesService: RiskCategoriesService
  ) {}

  data: any = null;
  isDisabled: boolean = false;


  // Control Table
  displayedControlListColumns: string[] = [
    'control', 
    'type', 
    'frequency',
    'owner',
    'effectiveness',
    'residualRisk',
    'movement'
  ];
  controlListDataSource:any = [];


   // Action Plan Table
  displayedActionPlanColumns: string[] = [
    'milestone', 
    'raci', 
    'startDate',
    'dueDate',
    'completionRate',
    'supportingDocument',
  ];

  actionPlanListDataSource:any = [];


  formatRaciTooltip(raciList: any[]): string {
    if (!raciList || raciList.length === 0) {
      return 'No RACI assigned';
    }
    return raciList.map((raci, index) => 
      `${index + 1}. ${raci.type}: ${raci.owner}`
    ).join('\n');
  }

  getAssessmentTotalScore(){
    const likelihood = this.data['assessmentDetails'] && this.data['assessmentDetails']['likelihood'] !== '' ? this.data['assessmentDetails']['likelihood'] : 0;
    const impact = this.data['assessmentDetails'] && this.data['assessmentDetails']['impact'] !== '' ? this.data['assessmentDetails']['impact'] : 0;
    return Number(likelihood) * Number(impact);
  }


  approveRisk(){
    let updatedData = this.riskRegistersService.riskRegisterData;
      let dialogRef =  this.modal.openFeedbackModal('The risk has been successfully approved.', 'fa-light fa-circle-check text-primary');
      dialogRef.afterClosed().subscribe((r: any) => {
        let index = this.riskRegistersService.riskRegisterList.findIndex((item: any) => item.id === updatedData.id);
        if(index !== -1){
          updatedData['status'] = 'Approved';
          this.riskRegistersService.riskRegisterList[index] = updatedData;
          console.log('Updated Risk Register List: ', this.riskRegistersService.riskRegisterList);
        }
        this.router.navigate(['/risk-and-assurance/risk-registers']);
        this.riskRegistersService.clearData()
      });
  }

  declineRisk(){
    let updatedData = this.riskRegistersService.riskRegisterData;
    let dialogRef = this.modal.openFeedbackModal('The risk has been successfully declined.', 'fa-light fa-circle-check text-primary');
    dialogRef.afterClosed().subscribe((r: any) => {
      let index = this.riskRegistersService.riskRegisterList.findIndex((item: any) => item.id === updatedData.id);
      if(index !== -1){
        updatedData['status'] = 'Declined';
        this.riskRegistersService.riskRegisterList[index] = updatedData;
        console.log('Updated Risk Register List: ', this.riskRegistersService.riskRegisterList);
      }
      this.router.navigate(['/risk-and-assurance/risk-registers']);
      this.riskRegistersService.clearData()
    });
  }

  goBack(){
    this.previousTab.emit();
  }

  // Navigate to specific tabs using goToTab emitter
  goToDefinitionTab() {
    this.goToTab.emit(0);
  }

  goToAssessmentTab() {
    this.goToTab.emit(1);
  }

  goToControlsTab() {
    this.goToTab.emit(2);
  }

  goToActionPlansTab() {
    this.goToTab.emit(3);
  }

  goToAuditTrailTab() {
    this.goToTab.emit(5);
  }

  getFinancialYearData(id: number){
    let strategicPlanData = this.strategicPlanService.getStrategicPlanDataById(id);
    let yearData = this.financialYearsService.getFinancialYearDataById(strategicPlanData.financialYear);
    return yearData?.name || '';
  }


  getAnnualPerformancePlanByStrategicPlanId(strategicPlanId: number){
    let item = this.annualPerformancePlanService.annualPerformancePlanList.find((o: any) => o.strategicPlanId === strategicPlanId);
    return item;
  }

  getNewRiskRef(){
    let businessUnitData = this.businessUnitsService.getBusinessUnitDataById(this.riskRegistersService.riskRegisterData.definitionDetails.businessUnit);
    let newId = this.riskRegistersService.riskRegisterList.length + 1;
    let abbr = ''
    if(businessUnitData.abbr !== ''){
      abbr = businessUnitData.abbr.toUpperCase();
    }
    return `R${newId.toString().padStart(3, '0')}-${abbr}`;
  }


  submitRisk() {
    console.log('Risk Register Data: ', this.riskRegistersService.riskRegisterData);

    if(this.riskRegistersService.riskRegisterData && this.riskRegistersService.riskRegisterData['id']){
      this.updateRisk();
      return;
    }

      let newData = this.riskRegistersService.riskRegisterData;
      let newId = this.riskRegistersService.riskRegisterList.length + 1;
      newData['id'] = newId;
      newData['riskId'] = this.getNewRiskRef();
      newData['locked'] = true;
      newData['dateCreated'] = this.dateUtilsService.getCurrentDate();
      newData['status'] = 'Submitted';
      
      let dialogRef =  this.modal.openFeedbackModal('The risk has been successfully created and registered in the system. <br/><br/> <b class="text-primary">Risk ID: '+ newData['riskId'] +'</b>', 'fa-light fa-circle-check text-primary');
      dialogRef.afterClosed().subscribe((r: any) => {
        this.riskRegistersService.riskRegisterList = [...this.riskRegistersService.riskRegisterList, newData];
        console.log('Updated Risk Register List: ', this.riskRegistersService.riskRegisterList);
        this.router.navigate(['/risk-and-assurance/risk-registers']);
        this.riskRegistersService.clearData()
      });

  }

  updateRisk() {
      let updatedData = this.riskRegistersService.riskRegisterData;
      let dialogRef =  this.modal.openFeedbackModal('The risk has been successfully updated.', 'fa-light fa-circle-check text-primary');
      dialogRef.afterClosed().subscribe((r: any) => {
        // Update existing item
        this.riskRegistersService.riskRegisterList = this.riskRegistersService.riskRegisterList.map((o: any) => {
          if(o.id.toString() == updatedData.id.toString()){
            updatedData['locked'] = true;
            return { ...o, ...updatedData };
          }
          return o;
        });
        this.router.navigate(['/risk-and-assurance/risk-registers']);
        this.riskRegistersService.clearData()
      });
  }


  



  setData() {
    if(this.riskRegistersService.riskRegisterData){
      this.data = this.riskRegistersService.riskRegisterData;

      if(this.data['controlDetails'] && this.data['controlDetails']['controlList']){
        // Create new array reference to trigger change detection
        this.controlListDataSource = [...this.data['controlDetails']['controlList']];
      } else {
        this.controlListDataSource = [];
      }

      if(this.data['actionPlanDetails'] && this.data['actionPlanDetails']['actionPlanList']){
        // Create new array reference to trigger change detection
        this.actionPlanListDataSource = [...this.data['actionPlanDetails']['actionPlanList']];
      } else {
        this.actionPlanListDataSource = [];
      }
    }
  }

  ngOnInit(): void {
    this.setData()
  }

  ngDoCheck(): void {
    // Refresh data when service data changes
    this.setData();
  }
}
