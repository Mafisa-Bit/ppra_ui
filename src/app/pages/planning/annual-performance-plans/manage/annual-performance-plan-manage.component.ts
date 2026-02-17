import { CommonModule } from '@angular/common';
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
import { MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { dateUtilsService } from 'src/app/services/dateUtils/dateUtils.service';
import { modalService } from 'src/app/services/modal/modal.service';
import { annualPerformancePlanService } from 'src/app/services/pages/annual-performance-plan/annual-performance-plan.service';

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
  selector: 'app-annual-performance-plan-manage',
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
    MatExpansionModule
  ],
  templateUrl: './annual-performance-plan-manage.component.html',
  styleUrl: './annual-performance-plan-manage.component.css'
})
export class AnnualPerformancePlanManageComponent {

  constructor(
    private FormBuilder: FormBuilder,
    private modal: modalService,
    private route: ActivatedRoute,
    private router: Router,
    private annualPerformancePlanService: annualPerformancePlanService,
    private dateUtilsService: dateUtilsService
  ) {}



  @ViewChild('containerElement') containerElement: any;
  
  isDisabled: boolean = false;
  activityList:any = [];
  itemData:any = {
    activityDescription: '',
    quarter1Status: '',
    quarter2Status: '',
    quarter3Status: '',
    quarter4Status: '',
    reasonForDeviations: '',
    correctiveAction: '',
    file: null
  }
 
  form!: FormGroup;
  initFormGroup() {

    let formData = this.annualPerformancePlanService.annualPerformancePlanList.find((o: any) => o.id.toString() == this.getId().toString());
    if(formData !== undefined){
      this.activityList = formData.activityList;
    }
    this.form = this.FormBuilder.group({
      outputIndicator: new FormControl({value: formData?.outputIndicator || '', disabled: this.isDisabled }, [Validators.required]),
      annualTarget: new FormControl({value: formData?.annualTarget || '', disabled: this.isDisabled }, [Validators.required]),
      riskAppetite: new FormControl({value: formData?.riskAppetite || '', disabled: this.isDisabled }, [Validators.required]),
      owner: new FormControl({value: formData?.owner || '', disabled: this.isDisabled }, [Validators.required]),
      activityList: this.FormBuilder.array(this.initAccordionFormBuilder()),
    });
  }

   // Initialise accordion validators
  initAccordionFormBuilder() {
    let list:any = [];
    for (var i = 0; i < this.activityList.length; i++) {
      let item = this.activityList[i];
      let accordion =  this.FormBuilder.group({
          activityDescription: new FormControl({ value: item['activityDescription'] || '', disabled: this.isDisabled }, [Validators.required]),
          quarter1Status: new FormControl({ value: item['quarter1Status'] || '', disabled: this.isDisabled }, [Validators.required]),
          quarter2Status: new FormControl({ value: item['quarter2Status'] || '', disabled: this.isDisabled }, [Validators.required]),
          quarter3Status: new FormControl({ value: item['quarter3Status'] || '', disabled: this.isDisabled }, [Validators.required]),
          quarter4Status: new FormControl({ value: item['quarter4Status'] || '', disabled: this.isDisabled }, [Validators.required]),
          reasonForDeviations: new FormControl({ value: item['reasonForDeviations'] || '', disabled: this.isDisabled }, [Validators.required]),
          correctiveAction: new FormControl({ value: item['correctiveAction'] || '', disabled: this.isDisabled }, [Validators.required]),
      });
      list.push(accordion);
    }
    return list;
  }


   // Single accordion list default validators
   getNewFormGroupField(){
    return this.FormBuilder.group({
      activityDescription: new FormControl({ value: '', disabled: this.isDisabled }, [Validators.required]),
      quarter1Status: new FormControl({ value: '', disabled: this.isDisabled }, [Validators.required]),
      quarter2Status: new FormControl({ value: '', disabled: this.isDisabled }, [Validators.required]),
      quarter3Status: new FormControl({ value: '', disabled: this.isDisabled }, [Validators.required]),
      quarter4Status: new FormControl({ value: '', disabled: this.isDisabled }, [Validators.required]),
      reasonForDeviations: new FormControl({ value: '', disabled: this.isDisabled }, [Validators.required]),
      correctiveAction: new FormControl({ value: '', disabled: this.isDisabled }, [Validators.required]),
    })
  }

  addNewItem() {
    const newObj = JSON.parse(JSON.stringify(this.itemData));
    this.activityList.push(newObj);

    const control = <FormArray>this.form.controls['activityList'];
    control.push(this.getNewFormGroupField());

    setTimeout(() => {
      let count = this.activityList.length;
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
    this.activityList.splice(index, 1);
    (this.form.get('activityList') as FormArray).removeAt(index)
  }

  onFileSelected(event: any, index: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.activityList[index].file = file;
      return;
    }
    this.activityList[index].file = null;
  }

  

  getId():string{
    let id = this.route.snapshot.queryParams['id'];
    if (id === undefined || id === null) {
      return '';
    }
    return id;
  }


  saveForm(){
    console.log('Payload: ', this.form.getRawValue());
    if(!this.form.valid){   
       this.modal.openFeedbackModal('Complete all required fields', 'fa-light fa-circle-exclamation text-primary');
       return;
    }
      
    // Add item
    if(this.getId() === ''){
      let dialogRef =  this.modal.openFeedbackModal(`You have successfully created the annual performance plan`, 'fa-light fa-circle-check text-primary');
      dialogRef.afterClosed().subscribe((r: any) => {
        this.router.navigate(['/planning/annual-performance-plans']);
      });


      let newData = this.form.getRawValue();
      let newId = this.annualPerformancePlanService.annualPerformancePlanList.length + 1;
      newData['id'] =  newId;
      newData['planId'] = 'APP-' + newId;
      newData['dateCreated'] = this.dateUtilsService.getCurrentDate();
      this.annualPerformancePlanService.annualPerformancePlanList.push(newData);
      return;
    }

    // Update existing item
    this.annualPerformancePlanService.annualPerformancePlanList = this.annualPerformancePlanService.annualPerformancePlanList.map((o: any) => {
      if(o.id.toString() == this.getId().toString()){
        let updatedData = this.form.getRawValue();
        return { ...o, ...updatedData };
      }
      return o;
    });
    let dialogRef =  this.modal.openFeedbackModal(`You have successfully updated the annual performance plan`, 'fa-light fa-circle-check text-primary');
    dialogRef.afterClosed().subscribe((r: any) => {
      this.router.navigate(['/planning/annual-performance-plans']);
    });
  }

  ngOnInit() {
    this.initFormGroup()
  }
}
