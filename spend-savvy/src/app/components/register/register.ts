import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  registerForm;
  constructor(
    private fb: FormBuilder,
    private toastr: ToastrService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      firstname: ['', [Validators.required]],
      lastname: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required , passwordStrength]],
      confirmPassword: ['']
    },
    {validators: missMatch}
  );
    
    function passwordStrength(control: AbstractControl): ValidationErrors | null {
      const value = control.value;
      if (!value) return null;
      const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,18}$/;
      const valid = regex.test(value);
      return valid ? null : {weakPassword : true};
    }

    function missMatch(group: AbstractControl): ValidationErrors | null{
      const passValue = group.get('password')?.value;
      const confirmValue = group.get('confirmPassword')?.value;
      if (passValue != confirmValue){
        return {passwordMismatch : true}
      }
      return null;
    }
  }

  onSubmit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }
    if (this.registerForm.valid) {
      console.log(this.registerForm.value);
      this.toastr.success('Registered successfully');
    }
    this.registerForm.reset();
  }

  goBack(){
    this.router.navigate(['/login']);
  }

}
