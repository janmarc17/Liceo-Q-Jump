import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-user-signup',
  standalone: true,
  imports: [FormsModule, NgIf, RouterLink],
  templateUrl: './user-signup.component.html',
  styleUrls: ['./user-signup.component.css']
})
export class UserSignupComponent {
  fullName = '';
  studentId = '';
  email = '';
  password = '';
  confirmPassword = '';
  showPassword = false;
  showConfirm = false;
  errorMsg = '';

  constructor(private authService: AuthService, private router: Router) {}

  goBack() { this.router.navigate(['/user/login']); }

  register() {
    if (!this.fullName || !this.studentId || !this.email || !this.password) {
      this.errorMsg = 'All fields are required.'; return;
    }
    if (!this.email.includes('@liceo.edu.ph')) {
      this.errorMsg = 'Use your @liceo.edu.ph email address.'; return;
    }
    if (this.password !== this.confirmPassword) {
      this.errorMsg = 'Passwords do not match.'; return;
    }
    if (this.password.length < 6) {
      this.errorMsg = 'Password must be at least 6 characters.'; return;
    }
    if (this.authService.registerStudent(this.fullName, this.studentId, this.email, this.password)) {
      this.router.navigate(['/user/home']);
    }
  }
}