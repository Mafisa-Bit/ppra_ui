import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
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
  selector: 'app-manage-risk-control',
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
    MatNativeDateModule
  ],
  templateUrl: './manage-risk-control.component.html',
  styleUrl: './manage-risk-control.component.css',
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: MY_FORMATS },
  ],
})
export class ManageRiskControlComponent {
  constructor(
    public dialogRef: MatDialogRef<ManageRiskControlComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private FormBuilder: FormBuilder
  ) {}

  form: any;
  initFormGroup() {
    let formData = null;
    if(this.data.id !== ''){
      formData = this.data;
    }
    
    this.form = this.FormBuilder.group({
      control: new FormControl(formData?.control || '', [Validators.required]),
      type: new FormControl(formData?.type || '', [Validators.required]),
      frequency: new FormControl(formData?.frequency || '', [Validators.required]),
      owner: new FormControl(formData?.owner || '', [Validators.required]),
      effectiveness: new FormControl(formData?.effectiveness || '', [Validators.required]),
      residualRisk: new FormControl(formData?.residualRisk || '', [Validators.required]),
    });
  }

  getTotalScore(){
    const likelihood = this.form.get('effectiveness')?.value || 0;
    const impact = this.form.get('residualRisk')?.value || 0;
    return Number(likelihood) * Number(impact);
  }

  closeModal(): void {
    this.dialogRef.close({ isConfirmed: false });
  }

  saveChanges(){
    if(this.form.valid){
      this.dialogRef.close({ isConfirmed: true,  formData: this.form.getRawValue() });
    }
  }

  ngOnInit() {
    this.initFormGroup()
  }
  
}
