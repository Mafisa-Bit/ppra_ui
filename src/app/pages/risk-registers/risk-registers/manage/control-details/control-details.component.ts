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
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { Router } from '@angular/router';
import { modalService } from 'src/app/services/modal/modal.service';
import { riskRegistersService } from 'src/app/services/pages/risk-registers/risk-registers.service';
import { ManageRiskControlComponent } from './manage-risk-controls/manage-risk-control.component';
import { MatDialog } from '@angular/material/dialog';
import { RatingsService } from 'src/app/services/ratings/ratings.service';
import { BusinessUnitsService } from 'src/app/services/store-service/business-units/business-units.service';
import { RiskControlFrequencesService } from 'src/app/services/store-service/risk-control-frequences/risk-control-frequences.service';
import { RiskControlTypesService } from 'src/app/services/store-service/risk-control-types/risk-control-types.service';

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
  selector: 'app-control-details',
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
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatCheckboxModule
  ],
  templateUrl: './control-details.component.html',
  styleUrl: './control-details.component.css'
})
export class ControlDetailsComponent {

  @Output() nextTab = new EventEmitter<void>();
  @Output() previousTab = new EventEmitter<void>();
  @Output() goToTab = new EventEmitter<number>();

  constructor(
    private FormBuilder: FormBuilder,
    private modal: modalService,
    private router: Router,
    private dialog: MatDialog,
    private location: Location,
    private riskRegistersService: riskRegistersService,
    public ratingsService: RatingsService,
    public businessUnitsService: BusinessUnitsService,
    public riskControlTypesService: RiskControlTypesService,
    public frequenciesService: RiskControlFrequencesService,
  ) {}

  isDisabled: boolean = false;


  // Table columns
  displayedColumns: string[] = [
    'control', 
    'type', 
    'frequency',
    'owner',
    'effectiveness',
    'residualRisk',
    'movement',
    'actions', 
  ];

  controlList:any = [];

  addNewItem(){
    const dialogRef = this.dialog.open(ManageRiskControlComponent, {
          data: {
            id: '',
          },
          panelClass: 'modal-md',
          autoFocus: false,
          restoreFocus: false
      });
      dialogRef.afterClosed().subscribe((r: any) => {
        if (r && r.isConfirmed) {
          console.log('New Control: ', r.formData);
          let id = this.controlList.length + 1;
          r.formData['id'] = id;
          this.controlList = [...this.controlList, r.formData];
          console.log('controlList: ', this.controlList);
        }
      });
  }

  updateItem(index: number){
    let r = this.controlList[index];
    const dialogRef = this.dialog.open(ManageRiskControlComponent, {
      data: r,
      panelClass: 'modal-md',
      autoFocus: false,
      restoreFocus: false
    });
    dialogRef.afterClosed().subscribe((r: any) => {
      if (r && r.isConfirmed) {
        console.log('Updated Control: ', r.formData);
        this.controlList = this.controlList.map((item: any, i: number) => 
          i === index ? { ...item, ...r.formData } : item
        );
        console.log('controlList: ', this.controlList);
      }
    });
  }


  
  goBack(){
   this.previousTab.emit();
  }
  
  goNext() {
    if(this.controlList.length > 0) {

      let newData = {
        'overallControlEffectiveness': '0',
        'controlList': this.controlList
      }
      this.riskRegistersService.riskRegisterData['controlDetails'] = newData
      this.nextTab.emit();


      console.log('Control Details: ', this.riskRegistersService.riskRegisterData['controlDetails']['controlList']);
      return;
    }
   
    this.modal.openFeedbackModal('Controls are required fields', 'fa-light fa-circle-exclamation text-primary');
  }


  

  setControlData(){
    let controlDetails = this.riskRegistersService.riskRegisterData['controlDetails'];
    this.controlList = controlDetails?.controlList || [];
  }
  ngOnInit(): void {
    this.setControlData();
  }
}
