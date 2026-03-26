import { CommonModule, Location } from '@angular/common';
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
import { EmergingRiskService } from 'src/app/services/pages/risk-registers/emerging-risk.service';
import { IncidentsService } from 'src/app/services/pages/risk-registers/incidents-registers.service';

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
  selector: 'app-emerging-risk-manage',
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
  templateUrl: './emerging-risks-manage.component.html',
  styleUrls: ['./emerging-risks-manage.component.css']
})
export class EmergingRisksManageComponent {

  constructor(
    private FormBuilder: FormBuilder,
    private modal: modalService,
    private route: ActivatedRoute,
    private router: Router,
    private emergingRisksService: EmergingRiskService,
    private dateUtilsService: dateUtilsService,
    private location: Location
  ) {}
  
  isDisabled: boolean = false;
 
  form!: FormGroup;
  initFormGroup() {

    let formData = this.emergingRisksService.emergingRiskList.find((o: any) => o.id.toString() == this.getId().toString());
    this.form = this.FormBuilder.group({
      description: new FormControl({value: formData?.description || '', disabled: this.isDisabled }, [Validators.required]),
      signalSource: new FormControl({value: formData?.signalSource || '', disabled: this.isDisabled }, [Validators.required]),
      severity: new FormControl({value: formData?.severity || '', disabled: this.isDisabled }, [Validators.required]),
    });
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
      let dialogRef =  this.modal.openFeedbackModal(`You have successfully created the emerging risk`, 'fa-light fa-circle-check text-primary');
      dialogRef.afterClosed().subscribe((r: any) => {
        this.router.navigate(['/risk-and-assurance/emerging-risks']);
      });


      let newData = this.form.getRawValue();
      newData['id'] =  this.emergingRisksService.emergingRiskList.length + 1;
      newData['status'] = 'Under Review';
      newData['locked'] = true;
      newData['dateCreated'] = this.dateUtilsService.getCurrentDate();
      this.emergingRisksService.emergingRiskList.push(newData);
      return;
    }

    // Update existing item
    this.emergingRisksService.emergingRiskList = this.emergingRisksService.emergingRiskList.map((o: any) => {
      if(o.id.toString() == this.getId().toString()){
        let updatedData = this.form.getRawValue();
        updatedData['locked'] = true;
        return { ...o, ...updatedData };
      }
      return o;
    });
    let dialogRef =  this.modal.openFeedbackModal(`You have successfully updated the emerging risk`, 'fa-light fa-circle-check text-primary');
    dialogRef.afterClosed().subscribe((r: any) => {
      this.router.navigate(['/risk-and-assurance/emerging-risks']);
    });
  }

  goBack(){
    this.location.back();
  }


  ngOnInit() {
    this.initFormGroup()
  }
}
