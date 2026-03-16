import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { AuthService, AppUser } from '../../services/auth.service';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [RouterLink, FormsModule, NgIf],
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.css']
})
export class UserProfileComponent implements OnInit {
  user: AppUser | null = null;
  editMode = false;

  constructor(private authService: AuthService) {}
  ngOnInit() { this.user = this.authService.getCurrentUser(); }
  toggleEdit() { this.editMode = !this.editMode; }
  save() {
    if (this.user) { this.authService.updateUser(this.user); }
    this.editMode = false;
  }
}