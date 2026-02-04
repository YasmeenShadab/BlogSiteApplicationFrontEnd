import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-register',
  imports: [FormsModule, CommonModule],
  standalone: true,
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  username: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';

  constructor(private authService: Auth, private router: Router) { }

  successMessage = '';
  onSubmit(form: any) {

    if (form.invalid || this.password !== this.confirmPassword) {
      return;
    }
  
    const user = {
      UserName: this.username,
      Email: this.email,
      Password: this.password
    };
  
    this.authService.register(user).subscribe({
      next: (res: any) => {
  
        if (res === "User Registered Successfully") {
          alert(res);
          this.router.navigate(['/login']);
        } else {
          alert("Unexpected response from server");
        }
      },
      error: () => {
        alert("Registration Failed");
      }
    });
  }
  

  goHome() {
    this.router.navigate(['/']); 
  }
}

