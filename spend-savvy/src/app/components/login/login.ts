import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Auth } from '../../auth';


@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    NgIf
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
  standalone: true,
})
export class Login {
  loginForm;
  constructor(
    private router:Router,
    private fb:FormBuilder,
    private toastr: ToastrService,
    private auth: Auth
  ) {
    this.loginForm = this.fb.group({
      email:['', [Validators.required, Validators.email]],
      password:['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit(){
    if(this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    // const { email, password } = this.loginForm.value;

    // if(email === 'admin@mail.com' && password === 'pass@123') {
    //   this.router.navigate(['/dashboard'])
    // } else {
    //   this.loginForm.markAllAsTouched();
    //   this.toastr.error('Invalid email or password');
    // }
    this.auth.login(this.loginForm.value).subscribe(res => {
      if(res.success) {
        this.toastr.success('Login successful');
        this.router.navigate(['/dashboard']);
      } else {
        this.loginForm.markAllAsTouched();
        this.toastr.error('Invalid email or password');
      }
    });
  }
}
