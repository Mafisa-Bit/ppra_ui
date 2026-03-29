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
import { Router, RouterLink } from '@angular/router';
import { FooterComponent } from 'src/app/core/footer/footer.component';
import { modalService } from 'src/app/services/modal/modal.service';
import { userService } from 'src/app/services/user/user.service';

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
  selector: 'app-auth',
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
    MatCheckboxModule,
    FooterComponent,
    RouterLink
],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css'
})
export class AuthComponent {

  constructor(
    private FormBuilder: FormBuilder,
    private modal: modalService,
    private userService: userService,
    private router: Router,
    private location: Location
  ) {}

  isDisabled: boolean = false;

  form: any;
  initFormGroup() {
    this.form = this.FormBuilder.group({
      username: new FormControl('', [Validators.required]),
      password: new FormControl('', [Validators.required]),
    });
  }

  submit() {
    console.log('Payload: ', this.form.getRawValue());
    if (this.form.valid) {
      this.userService.login(this.form.getRawValue()).subscribe({
        next: () => {
          this.router.navigate(['/dashboard']);
        },
        error: () => {
          this.modal.openFeedbackModal('Invalid username or password.', 'fa-light fa-circle-exclamation text-danger');
        }
      });
      return;
    }
    this.modal.openFeedbackModal('Provide username and password.', 'fa-light fa-circle-exclamation text-danger');
  }


  

  ngOnInit(): void {
    this.initFormGroup();
  }
}
