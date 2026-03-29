import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, OnInit } from '@angular/core';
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
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { modalService } from 'src/app/services/modal/modal.service';
import { DefinitionDetailsComponent } from './definition-details/definition-details.component';
import { MatTabsModule } from '@angular/material/tabs';
import { userService } from 'src/app/services/user/user.service';
import { FooterComponent } from "src/app/core/footer/footer.component";
import { AssessmentDetailsComponent } from './assessment-details/assessment-details.component';
import { ControlDetailsComponent } from './control-details/control-details.component';
import { ActionPlanDetailsComponent } from './action-plan-details/action-plan-details.component';
import { riskRegistersService } from 'src/app/services/pages/risk-registers/risk-registers.service';
import { SummaryComponent } from './summary/summary.component';
import { AuditTrailComponent } from './audit-trail/audit-trail.component';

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
  selector: 'app-risk-register-manage',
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
    MatTabsModule,
    DefinitionDetailsComponent,
    AssessmentDetailsComponent,
    ControlDetailsComponent,
    ActionPlanDetailsComponent,
    SummaryComponent,
    AuditTrailComponent

],
  templateUrl: './risk-register-manage.component.html',
  styleUrl: './risk-register-manage.component.css'
})
export class RiskRegisterManageComponent {

  constructor(
    private FormBuilder: FormBuilder,
    private modal: modalService,
    private userService: userService,
    private route: ActivatedRoute,
    public riskRegistersService: riskRegistersService
  ) {}

  selectedTabIndex: number = 0;

  goToNextTab() {
    if (this.selectedTabIndex < 5) { // 5 is the index of the last tab (0-based indexing)
      this.selectedTabIndex++;
    }
  }

  goToPreviousTab() {
    if (this.selectedTabIndex > 0) { // Don't go below the first tab
      this.selectedTabIndex--;
    }
  }

  goToTab(index: number) {
    if (index >= 0 && index <= 5) {
      this.selectedTabIndex = index;
    }
  }

  getId():string{
    let id = this.route.snapshot.queryParams['id'];
    if (id === undefined || id === null) {
      return '';
    }
    return id;
  }
  getReference():string{
    let id = this.getId();
    let data = this.riskRegistersService.riskRegisterList.find((o: any) => o.id.toString() == id.toString());
    if(data && data.riskId){
      return  data.riskId;
    } 
    return '';
  }

  getNewRiskId():string{
      let newId = this.riskRegistersService.riskRegisterList.length + 1;
      return `R${newId.toString().padStart(3, '0')}-ICT`;
  }

  setRiskData (){
    let formData = this.riskRegistersService.riskRegisterList.find((o: any) => o.id.toString() == this.getId().toString());
    if(formData !== undefined){
      this.selectedTabIndex = 4; // Set to summary tab
      this.riskRegistersService.riskRegisterData = formData;
      return;
    }
    this.riskRegistersService.clearData();
  }

  ngOnInit() {
    if (this.getId() !== '') {
      this.riskRegistersService.fetchRiskRegister(Number(this.getId())).subscribe({
        next: () => this.setRiskData()
      });
      return;
    }
    this.setRiskData();
  }
}
