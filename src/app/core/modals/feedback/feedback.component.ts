import { CommonModule } from '@angular/common';
import {Component,Inject} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-feedback',
  templateUrl: './feedback.component.html',
  styleUrl: './feedback.component.css',
  standalone: true,
  imports: [
      CommonModule,
      MatButtonModule,
      MatIconModule,
  ],
})
export class FeedbackComponent {
  constructor(
    public dialogRef: MatDialogRef<FeedbackComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {}

  closeModal(): void {
    this.dialogRef.close();
  }

}
