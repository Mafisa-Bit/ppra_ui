import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import * as moment from 'moment';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelect, MatSelectModule } from '@angular/material/select';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import {
  DateAdapter,
  MAT_DATE_FORMATS,
  MAT_DATE_LOCALE,
  MatNativeDateModule,
} from '@angular/material/core';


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
  selector: 'app-add-calender-event',
  standalone: true,
  imports: [CommonModule, 
    MatIconModule, 
    MatInputModule, 
    MatButtonModule, 
    MatFormFieldModule, 
    MatSelectModule,
    MatDialogModule, 
    MatDatepickerModule,
    ReactiveFormsModule],
  templateUrl: './add-calender-event.component.html',
  styleUrl: './add-calender-event.component.css',
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: MY_FORMATS },

  ],
})
export class AddCalenderEventComponent {
  constructor(
    public dialogRef: MatDialogRef<AddCalenderEventComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private FormBuilder: FormBuilder
  ) {}

  form: any;
  eventTypes = [
    { label: 'Event', value: 'event' },
    { label: 'Birthday', value: 'birthday' },
  ];


  initFormGroup() {
    this.form = this.FormBuilder.group({
      title: new FormControl(this.data?.title || '', [Validators.required]),
      type: new FormControl(this.data?.type || '', [Validators.required]),
      date: new FormControl(this.data?.date || '', [Validators.required]),
      time: new FormControl(this.data?.time || '', []),
    });
  }

  closeModal(): void {
    this.dialogRef.close({ isConfirmed: false });
  }

  saveChanges(){
    if(this.form.valid){
      this.dialogRef.close({ isConfirmed: true,  form: this.form});
    }
  }

  ngOnInit() {
    this.initFormGroup();
    // Format date to YYYY-MM-DD when selected
    this.form.get('date').valueChanges.subscribe((val: any) => {
      if (val && moment.isMoment(val)) {
        this.form.get('date').setValue(val.format('YYYY-MM-DD'), { emitEvent: false });
      }
    });
  }
  
}
