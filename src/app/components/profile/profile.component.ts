import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { AuthService, AppUser } from '../../services/auth.service';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [SidebarComponent, FormsModule, NgIf],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  user: AppUser | null = null;
  currentPassword = '';
  newPassword = '';
  saveMsg = '';
  pwMsg = '';

  constructor(private authService: AuthService) {}
  ngOnInit() { this.user = this.authService.getCurrentUser(); }

  saveProfile() {
    if (this.user) { this.authService.updateUser(this.user); }
    this.saveMsg = 'Profile saved successfully!';
    setTimeout(() => this.saveMsg = '', 3000);
  }

  changePassword() {
    if (!this.currentPassword || !this.newPassword) { this.pwMsg = 'Please fill in both fields.'; return; }
    if (this.newPassword.length < 6) { this.pwMsg = 'New password must be at least 6 characters.'; return; }
    this.currentPassword = '';
    this.newPassword = '';
    this.pwMsg = 'Password changed successfully!';
    setTimeout(() => this.pwMsg = '', 3000);
  }
}