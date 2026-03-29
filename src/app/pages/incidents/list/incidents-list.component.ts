import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSelectModule } from '@angular/material/select';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Router, RouterModule } from '@angular/router';
import { ReasonForEditComponent } from 'src/app/core/modals/reason-for-edit/reason-for-edit.component';
import { dateUtilsService } from 'src/app/services/dateUtils/dateUtils.service';
import { modalService } from 'src/app/services/modal/modal.service';
import { IncidentsService } from 'src/app/services/pages/risk-registers/incidents-registers.service';
import { riskRegistersService } from 'src/app/services/pages/risk-registers/risk-registers.service';
import { RatingsService } from 'src/app/services/ratings/ratings.service';
import { userService } from 'src/app/services/user/user.service';

@Component({
  selector: 'app-incidents-list',
  standalone: true,
  imports: [
    RouterModule,
    CommonModule,
    MatButtonModule,
    MatIcon,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatTooltipModule,
    MatInputModule, 
    MatFormFieldModule, 
    MatSelectModule,
    MatDialogModule, 
    ReactiveFormsModule,
    MatMenuModule
],
  templateUrl: './incidents-list.component.html',
  styleUrl: './incidents-list.component.css'
})
export class IncidentsListComponent {
constructor(
    private router: Router,
    public userService: userService,
    private modal: modalService,
    private dialog: MatDialog,
    public dateUtilsService: dateUtilsService,
    private incidentService: IncidentsService,
    public ratingsService: RatingsService
  ) {}


  // Table columns
  displayedColumns: string[] = [
    'id',
    'date', 
    'severity', 
    'classification',
    'riskId',
    'dateCreated',
    'actions', 
  ];

  getIncidentList(){
    return this.incidentService.incidentList;
  }

  lockRecord(x: any){
    const completeToggle = () => {
      this.incidentService.toggleLock(x).subscribe({
        next: (updated: any) => {
          this.modal.openFeedbackModal(updated.locked ? 'Successfully locked the record' : 'Successfully unlocked the record', updated.locked ? 'fa-light fa-light fa-lock-keyhole text-primary' : 'fa-light fa-light fa-unlock-keyhole text-primary');
        }
      });
    };
    if(!x.locked){
      completeToggle();
      return;
    }
    const dialogRef = this.dialog.open(ReasonForEditComponent, { data: {}, panelClass: 'modal-md', autoFocus: false, restoreFocus: false });
    dialogRef.afterClosed().subscribe((r: any) => { if(r.isConfirmed){ completeToggle(); } });
  }





  applyFilter(){

  }

  ngOnInit() {
    this.incidentService.loadIncidents().subscribe();
  }
}
