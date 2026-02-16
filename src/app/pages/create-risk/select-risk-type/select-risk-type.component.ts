import { CommonModule, Location } from '@angular/common';
import { Component } from '@angular/core';
import { MatButtonModule } from "@angular/material/button";
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-select-risk-type',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    RouterModule
  ],
  templateUrl: './select-risk-type.component.html',
  styleUrl: './select-risk-type.component.css'
})
export class SelectRiskTypeComponent {
  constructor(private location: Location, public router: Router) { }

  goBack() {
    this.location.back();
  }
  goHome(){
    this.router.navigate(['/dashboard']);
  }
}
