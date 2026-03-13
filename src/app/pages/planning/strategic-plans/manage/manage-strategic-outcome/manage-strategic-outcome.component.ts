import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelect, MatSelectModule } from '@angular/material/select';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import * as moment from 'moment';
import {
  DateAdapter,
  MAT_DATE_FORMATS,
  MAT_DATE_LOCALE,
  MatNativeDateModule,
} from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { ProgrammesService } from 'src/app/services/store-service/programmes/programmes.service';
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
  selector: 'app-manage-strategic-outcome',
  standalone: true,
  imports: [CommonModule, 
    MatIconModule, 
    MatInputModule, 
    MatButtonModule, 
    MatFormFieldModule, 
    MatSelectModule,
    MatAutocompleteModule,
    MatDialogModule, 
    ReactiveFormsModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './manage-strategic-outcome.component.html',
  styleUrl: './manage-strategic-outcome.component.css',
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: MY_FORMATS },
  ],
})
export class ManageStrategicOutcomeComponent {
  constructor(
    public dialogRef: MatDialogRef<ManageStrategicOutcomeComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private FormBuilder: FormBuilder,
    public programmesService: ProgrammesService,
    public businessUnitsService: BusinessUnitsService
  ) {}


  isDisabled = false;
  form: any;
  initFormGroup() {

    let formData = null;
    if(this.data.r.id !== ''){
      formData = this.data.r;
    }
    this.isDisabled = this.data.isDisabled;

    this.form = this.FormBuilder.group({
      strategicGoal: new FormControl({value: formData?.strategicGoal || '', disabled: this.isDisabled }, [Validators.required]),
      goalStatement: new FormControl({value: formData?.goalStatement || '', disabled: this.isDisabled }, [Validators.required]),
      goalOwner: new FormControl({value: formData?.goalOwner || '', disabled: this.isDisabled }, [Validators.required]),
      priority: new FormControl({value: formData?.priority || '', disabled: this.isDisabled }, [Validators.required]),
    });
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
