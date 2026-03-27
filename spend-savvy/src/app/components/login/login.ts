import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Auth } from '../../auth';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-login',
  imports: [
    FormsModule,
    CommonModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
  standalone: true,
})
export class Login {
  constructor(
    private router:Router,
    private toastr: ToastrService,
    private auth: Auth
  ) {
  }

  loginData = {
    email: '',
    password: ''
  };

  onSubmit(form: NgForm){
    if(form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    this.auth.login(form.value).subscribe({
      next: (res: any) => {
        this.auth.saveTokens(res.accessToken, res.refreshToken);
        this.router.navigate(['/home']);
        this.toastr.success('Logged in successfully');
        const uuid = res.user.uuid;
        if (uuid) {
          this.auth.getUserbyId(uuid).subscribe(user =>{
              console.log('User details:', user);
          });
        }
      },
      error: (err) => {
        this.toastr.error(err.error?.message || 'Login failed');
      }
    });
  }

  onRegister() {
    this.router.navigate(['/register']);
  }
}
