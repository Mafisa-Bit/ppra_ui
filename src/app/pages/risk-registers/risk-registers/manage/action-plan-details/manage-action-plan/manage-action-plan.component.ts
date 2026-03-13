import { CommonModule } from '@angular/common';
import { Component, Inject, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelect, MatSelectModule } from '@angular/material/select';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import * as moment from 'moment';
import {
  DateAdapter,
  MAT_DATE_FORMATS,
  MAT_DATE_LOCALE,
  MatNativeDateModule,
} from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatExpansionModule } from '@angular/material/expansion';
import { modalService } from 'src/app/services/modal/modal.service';
import { BusinessUnitsService } from 'src/app/services/store-service/business-units/business-units.service';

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
  selector: 'app-manage-action-plan',
  standalone: true,
  imports: [CommonModule, 
    MatIconModule, 
    MatInputModule, 
    MatButtonModule, 
    MatFormFieldModule, 
    MatSelectModule,
    MatDialogModule, 
    ReactiveFormsModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatExpansionModule
  ],
  templateUrl: './manage-action-plan.component.html',
  styleUrl: './manage-action-plan.component.css',
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: MY_FORMATS },
  ],
})
export class ManageActionPlanComponent {
  constructor(
    public dialogRef: MatDialogRef<ManageActionPlanComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private FormBuilder: FormBuilder,
    private modal: modalService,
    public businessUnitsService: BusinessUnitsService
  ) {}

  
    @ViewChild('containerElement') containerElement: any;
    
    isDisabled: boolean = false;

    
    file:any = null;
    raciList:any = [];
    itemData:any = {
      type: '',
      owner: '',
    }
    completionRateOptions: number[] = Array.from({ length: 100 }, (_, i) => i + 1);

    isShowReason:boolean = false;
   
    form!: FormGroup;
    initFormGroup() {
      let formData = null;
      if(this.data.id !== ''){
        formData = this.data;
        this.raciList = formData.raciList;
        this.file = formData?.file || null;
      }
      
      this.form = this.FormBuilder.group({
        milestone: new FormControl({value: formData?.milestone || '', disabled: this.isDisabled }, [Validators.required]),
        startDate: new FormControl({value: formData?.startDate || '', disabled: this.isDisabled }, [Validators.required]),
        dueDate: new FormControl({value: formData?.dueDate || '', disabled: this.isDisabled }, [Validators.required]),
        completionRate: new FormControl({value: formData?.completionRate || '', disabled: this.isDisabled }, [Validators.required]),
        reason: new FormControl({value: formData?.reason || '', disabled: this.isDisabled }, [Validators.nullValidator]),
        costImpact: new FormControl({value: formData?.costImpact || '', disabled: this.isDisabled }, [Validators.required]),
        costs: new FormControl({value: formData?.costs || '', disabled: this.isDisabled }, [Validators.nullValidator]),
        budgetApproved: new FormControl({value: formData?.budgetApproved || '', disabled: this.isDisabled }, [Validators.nullValidator]),
        raciList: this.FormBuilder.array(this.initAccordionFormBuilder()),
      });
    }
  
    handleCompletionRateChange(value: any) {
      this.isShowReason = true;
    }
     // Initialise accordion validators
    initAccordionFormBuilder() {
      let list:any = [];
      for (var i = 0; i < this.raciList.length; i++) {
        let item = this.raciList[i];
        let accordion =  this.FormBuilder.group({
            type: new FormControl({ value: item['type'] || '', disabled: this.isDisabled }, [Validators.required]),
            owner: new FormControl({ value: item['owner'] || '', disabled: this.isDisabled }, [Validators.required]),
        });
        list.push(accordion);
      }
      return list;
    }
  
  
     // Single accordion list default validators
     getNewFormGroupField(){
      return this.FormBuilder.group({
          type: new FormControl({ value: '', disabled: this.isDisabled }, [Validators.required]),
          owner: new FormControl({ value: '', disabled: this.isDisabled }, [Validators.required]),
      })
    }
  
    addNewItem() {
      const newObj = JSON.parse(JSON.stringify(this.itemData));
      this.raciList.push(newObj);
  
      const control = <FormArray>this.form.controls['raciList'];
      control.push(this.getNewFormGroupField());
  
      setTimeout(() => {
        let count = this.raciList.length;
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
    this.raciList.splice(index, 1);
    (this.form.get('raciList') as FormArray).removeAt(index)
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.file = file;
      return;
    }
    this.file = null;
  }
  
  

  closeModal(): void {
    this.dialogRef.close({ isConfirmed: false });
  }

  saveChanges(){
    if(!this.form.valid){
      this.modal.openFeedbackModal('Complete all the required fields', 'fa-light fa-circle-exclamation text-primary');
      return;
    }
    if(this.raciList.length < 1){
      this.modal.openFeedbackModal('RACI is required', 'fa-light fa-circle-exclamation text-primary');
      return;
    }
    let formData = this.form.getRawValue();
    formData['startDate'] = moment(formData['startDate']).format('YYYY-MM-DD');
    formData['dueDate'] = moment(formData['dueDate']).format('YYYY-MM-DD');
    formData['file'] = this.file;
    this.dialogRef.close({ isConfirmed: true,  formData: formData });
  
  }

  ngOnInit() {
    this.initFormGroup()
  }
  
}
