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
import { IncidentsService } from 'src/app/services/pages/risk-registers/incidents-registers.service';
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
  selector: 'app-incidents-manage',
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
  templateUrl: './incidents-manage.component.html',
  styleUrls: ['./incidents-manage.component.css']
})
export class IncidentsManageComponent {

  constructor(
    private FormBuilder: FormBuilder,
    private modal: modalService,
    private route: ActivatedRoute,
    private router: Router,
    private incidentsService: IncidentsService,
    public riskRegistersService: riskRegistersService,
    private dateUtilsService: dateUtilsService,
    private location: Location
  ) {}
  
  isDisabled: boolean = false;

  riskList:any = [];
 
  form!: FormGroup;
  initFormGroup() {

    let formData = this.incidentsService.incidentList.find((o: any) => o.id.toString() == this.getId().toString());
    this.form = this.FormBuilder.group({
      date: new FormControl({value: formData?.severity || '', disabled: this.isDisabled }, [Validators.required]),
      severity: new FormControl({value: formData?.severity || '', disabled: this.isDisabled }, [Validators.required]),
      classification: new FormControl({value: formData?.classification || '', disabled: this.isDisabled }, [Validators.required]),
      description: new FormControl({value: formData?.description || '', disabled: this.isDisabled }, [Validators.required]),
      riskId: new FormControl({value: formData?.riskId || '', disabled: this.isDisabled }, [Validators.required]),
      containmentAction: new FormControl({value: formData?.containmentAction || '', disabled: this.isDisabled }, [Validators.required]),

    });
  }

  getRiskIdById(id:any){
    let risk = this.riskList.find((o: any) => o.id.toString() == id.toString());
    if(risk){
      return risk.riskId;
    }
    return '';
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
      let dialogRef =  this.modal.openFeedbackModal(`You have successfully created the incident`, 'fa-light fa-circle-check text-primary');
      dialogRef.afterClosed().subscribe((r: any) => {
        this.router.navigate(['/risk-and-assurance/incidents']);
      });


      let newData = this.form.getRawValue();
      newData['id'] =  this.incidentsService.incidentList.length + 1;
      newData['status'] = 'Under Review';
      newData['dateCreated'] = this.dateUtilsService.getCurrentDate();
      this.incidentsService.incidentList.push(newData);
      return;
    }

    // Update existing item
    this.incidentsService.incidentList = this.incidentsService.incidentList.map((o: any) => {
      if(o.id.toString() == this.getId().toString()){
        let updatedData = this.form.getRawValue();
        updatedData['id'] = o.id;
        updatedData['status'] = o.status;
        updatedData['dateCreated'] = o.dateCreated;
        return updatedData;
      }
      return o;
    });
    let dialogRef =  this.modal.openFeedbackModal(`You have successfully updated the incident`, 'fa-light fa-circle-check text-primary');
    dialogRef.afterClosed().subscribe((r: any) => {
      this.router.navigate(['/risk-and-assurance/incidents']);
    });
  }

  goBack(){
    this.location.back();
  }

  ngOnInit() {
    this.initFormGroup()

    this.riskList = this.riskRegistersService.riskRegisterList.map((o: any) => {
      return {
        id: o.id,
        riskId: o.riskId,
        riskTitle: o.definitionDetails.riskTitle
      }
    });
  }
}
