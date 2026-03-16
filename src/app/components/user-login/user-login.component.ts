import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-user-login',
  standalone: true,
  imports: [FormsModule, NgIf, RouterLink],
  templateUrl: './user-login.component.html',
  styleUrls: ['./user-login.component.css']
})
export class UserLoginComponent {
  identifier = '';
  password = '';
  showPassword = false;
  errorMsg = '';

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    if (this.authService.loginStudent(this.identifier, this.password)) {
      this.router.navigate(['/user/home']);
    } else {
      this.errorMsg = 'Use your @liceo.edu.ph email or Student ID (min 7 digits) and password (min 4 chars).';
    }
  }
}