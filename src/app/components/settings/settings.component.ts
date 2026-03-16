import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [SidebarComponent, FormsModule, NgFor, NgIf],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css']
})
export class SettingsComponent {
  language = 'English';
  languagePref = 'enabled';
  queueTimeout = 30;
  officeLocations = ['Office A', 'Office B', 'Office C'];
  newLocation = '';
  saveMsg = '';

  saveAccountSettings() {
    this.saveMsg = 'Account settings saved!';
    setTimeout(() => this.saveMsg = '', 3000);
  }

  saveSystemSettings() {
    this.saveMsg = 'System settings saved!';
    setTimeout(() => this.saveMsg = '', 3000);
  }

  addLocation() {
    if (this.newLocation.trim()) {
      this.officeLocations.push(this.newLocation.trim());
      this.newLocation = '';
    }
  }

  editLocation(i: number) {
    const val = prompt('Edit location name:', this.officeLocations[i]);
    if (val) this.officeLocations[i] = val.trim();
  }
}