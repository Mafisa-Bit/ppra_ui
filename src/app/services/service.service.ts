import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ConfirmationComponent } from '../core/modals/confirmation/confirmation.component';
import { MatDialog } from '@angular/material/dialog';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {


  constructor(
    private dialog: MatDialog,
  ) { }


  openConfirmationModal(message: string) {
    const dialogRef = this.dialog.open(ConfirmationComponent, {
      data: {
        message: message,
        icon: 'fa-light fa-circle-exclamation text-accent',
      },
      panelClass: 'modal-sm',
      autoFocus: false,
    }).afterClosed().subscribe((r: any) => {
      if (r.isConfirmed) {
       
      }
    });
    return dialogRef;
  }
  

}


