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
import { RatingsService } from 'src/app/services/ratings/ratings.service';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { RiskControlFrequencesService } from 'src/app/services/store-service/risk-control-frequences/risk-control-frequences.service';
import { RiskControlTypesService } from 'src/app/services/store-service/risk-control-types/risk-control-types.service';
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
  selector: 'app-manage-risk-control',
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
    private FormBuilder: FormBuilder,
    public ratingsService: RatingsService,
    public businessUnitsService: BusinessUnitsService,
    public riskControlFrequencesService: RiskControlFrequencesService,
    public riskControlTypesService: RiskControlTypesService
  ) {}

  form: any;
  effectivenessOptions: string[] = [];
  filteredEffectivenessOptions!: Observable<string[]>;
  initFormGroup() {
    // Generate effectiveness options from 1% to 100%
    for (let i = 1; i <= 100; i++) {
      this.effectivenessOptions.push(`${i}%`);
    }

    let formData = null;
    if(this.data.id !== ''){
      formData = this.data;
    }
    
    // Calculate initial residual risk if effectiveness exists
    let initialResidualRisk = '';
    if (formData?.effectiveness) {
      const effectivenessNum = parseFloat(formData.effectiveness.toString().replace('%', ''));
      if (!isNaN(effectivenessNum)) {
        initialResidualRisk = this.ratingsService.calculateResidualRisk(effectivenessNum).toFixed(2);
      }
    }
    
    this.form = this.FormBuilder.group({
      control: new FormControl(formData?.control || '', [Validators.required]),
      type: new FormControl(formData?.type || '', [Validators.required]),
      frequency: new FormControl(formData?.frequency || '', [Validators.required]),
      owner: new FormControl(formData?.owner || '', [Validators.required]),
      effectiveness: new FormControl(formData?.effectiveness || '', [Validators.required]),
      residualRisk: new FormControl(initialResidualRisk || formData?.residualRisk || '', [Validators.required]),
    });

    // Setup autocomplete filtering
    this.filteredEffectivenessOptions = this.form.get('effectiveness')!.valueChanges.pipe(
      startWith(''),
      map((value: string) => this._filterEffectiveness(value || ''))
    );

    // Update residualRisk when effectiveness changes
    this.form.get('effectiveness')!.valueChanges.subscribe((value: string) => {
      if (value) {
        const effectivenessNum = parseFloat(value.toString().replace('%', ''));
        if (!isNaN(effectivenessNum)) {
          const residualRisk = this.ratingsService.calculateResidualRisk(effectivenessNum);
          this.form.get('residualRisk')!.setValue(residualRisk.toFixed(2), { emitEvent: false });
        }
      }
    });
  }

  private _filterEffectiveness(value: string): string[] {
    const filterValue = value.toLowerCase().replace('%', '');
    return this.effectivenessOptions.filter(option => 
      option.toLowerCase().includes(filterValue)
    );
  }

  getTotalScore(){
    const likelihood = this.form.get('effectiveness')?.value || 0;
    const impact = this.form.get('residualRisk')?.value || 0;
    return Number(likelihood) * Number(impact);
  }

  getEffectivenessValue(): number {
    const effectivenessStr = this.form?.get('effectiveness')?.value;
    if (!effectivenessStr) {
      return 0;
    }
    // Remove % sign and convert to number
    const numValue = parseFloat(effectivenessStr.toString().replace('%', ''));
    return isNaN(numValue) ? 0 : numValue;
  }

  getCalculatedResidualRisk(): string {
    const effectiveness = this.getEffectivenessValue();
    const residualRisk = this.ratingsService.calculateResidualRisk(effectiveness);
    return residualRisk.toFixed(2);
  }

  getResidualRiskColorClass(): string {
    const effectiveness = this.getEffectivenessValue();
    const residualRisk = this.ratingsService.calculateResidualRisk(effectiveness);
    return this.ratingsService.getResidualRiskColorClass(residualRisk);
  }

  getResidualRiskLabel(): string {
    const effectiveness = this.getEffectivenessValue();
    const residualRisk = this.ratingsService.calculateResidualRisk(effectiveness);
    return this.ratingsService.getResidualRiskLabel(residualRisk);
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
