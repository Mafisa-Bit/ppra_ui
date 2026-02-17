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
import { riskRegistersService } from 'src/app/services/pages/risk-registers/risk-registers.service';
import { RatingsService } from 'src/app/services/ratings/ratings.service';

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
  selector: 'app-assessment-details',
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
  templateUrl: './assessment-details.component.html',
  styleUrl: './assessment-details.component.css'
})
export class AssessmentDetailsComponent {

  @Output() nextTab = new EventEmitter<void>();
  @Output() previousTab = new EventEmitter<void>();
  @Output() goToTab = new EventEmitter<number>();

  constructor(
    private FormBuilder: FormBuilder,
    private modal: modalService,
    private router: Router,
    private location: Location,
    public ratingsService: RatingsService,
    private riskRegistersService: riskRegistersService
  ) {}

  isDisabled: boolean = false;

  form: any;
  initFormGroup() {
    let assessmentDetails = this.riskRegistersService.riskRegisterData['assessmentDetails'];
    this.form = this.FormBuilder.group({
      likelihood: new FormControl(assessmentDetails?.likelihood || '', [Validators.nullValidator]),
      impact: new FormControl(assessmentDetails?.impact || '', [Validators.nullValidator]),
    });
  }


  getTotalScore(){
    const likelihood = this.form.get('likelihood')?.value || 0;
    const impact = this.form.get('impact')?.value || 0;
    return Number(likelihood) * Number(impact);
  }

  goBack(){
    this.previousTab.emit();
  }
  
  goNext() {
    console.log('Assessement Details: ', this.form.getRawValue());
    if (this.form.valid) {
      this.riskRegistersService.riskRegisterData['assessmentDetails'] = this.form.getRawValue();
      this.nextTab.emit();
      return;
    }
    this.modal.openFeedbackModal('Complete all required fields', 'fa-light fa-circle-exclamation text-primary');
  }


  

  ngOnInit(): void {
    this.initFormGroup();
  }
}
