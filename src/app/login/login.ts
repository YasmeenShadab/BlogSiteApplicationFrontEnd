import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-login',
  standalone :true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email = '';
  password = '';
  loginForm: FormGroup;
  hidePassword = true;

  constructor(private authService: Auth,private fb: FormBuilder,private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  togglePassword() {
    this.hidePassword = !this.hidePassword;
  }

  onSubmit() {
    if (this.loginForm.valid) {
      console.log('Login Data:', this.loginForm.value);
      this.authService.login(this.email, this.password)
      .subscribe({
        next: (res) => {
          alert("Login Successful");

          // Save user
          localStorage.setItem('user', JSON.stringify(res));

          // Navigate
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          console.error(err);
          alert("Invalid Credentials");
        }
      });
    } else {
      console.log('Form Invalid');
    }
  }

  goHome() {
    this.router.navigate(['/']); 
  }
}