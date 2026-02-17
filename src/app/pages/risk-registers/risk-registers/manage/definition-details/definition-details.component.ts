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
import { Router } from '@angular/router';
import { modalService } from 'src/app/services/modal/modal.service';
import { annualPerformancePlanService } from 'src/app/services/pages/annual-performance-plan/annual-performance-plan.service';
import { riskRegistersService } from 'src/app/services/pages/risk-registers/risk-registers.service';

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
    MatCheckboxModule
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
    private annualPerformancePlanService: annualPerformancePlanService,
  ) {}

  isDisabled: boolean = false;

  appList: any = [];

  form: any;
  initFormGroup() {
    let definitionDetails = this.riskRegistersService.riskRegisterData['definitionDetails'];
    this.form = this.FormBuilder.group({
      annualPerformancePlan: new FormControl(definitionDetails?.annualPerformancePlan || '', [Validators.nullValidator]),
      outputIndicator: new FormControl(definitionDetails?.outputIndicator || '', [Validators.nullValidator]),
      annualTarget: new FormControl(definitionDetails?.annualTarget || '', [Validators.nullValidator]),
      businessUnit: new FormControl(definitionDetails?.businessUnit || '', [Validators.nullValidator]),
      riskTitle: new FormControl(definitionDetails?.riskTitle || '', [Validators.nullValidator]),
      riskCategory: new FormControl(definitionDetails?.riskCategory || '', [Validators.nullValidator]),
      owner: new FormControl(definitionDetails?.owner || '', [Validators.nullValidator]),
      riskStatement: new FormControl(definitionDetails?.riskStatement || '', [Validators.nullValidator]),
      rootCauses: new FormControl(definitionDetails?.rootCauses || '', [Validators.nullValidator]),
      consequences: new FormControl(definitionDetails?.consequences || '', [Validators.nullValidator]),
    });
  }

  handleAnnualPerformancePlanSelect(event: any){
    let selectedApp = event.value;
    let item = this.appList.find((a: any) => a.id.toString() === selectedApp.toString());
    if(item){
      this.form.get('outputIndicator').setValue(item.outputIndicator);
      this.form.get('annualTarget').setValue(item.annualTarget);
    } else {
      this.form.get('annualTarget').setValue('');
      this.form.get('outputIndicator').setValue('');
    }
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
