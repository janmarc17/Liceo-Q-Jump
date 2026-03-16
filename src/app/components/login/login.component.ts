import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  template: `
    <div class="role-select-page">
      <div class="top-bar"></div>
      <div class="logo-wrap">
        <div class="logo-icon"><span class="q-text">Q</span></div>
        <h1 class="brand">Liceo Q-jump</h1>
        <p class="tagline">Skip the Line. Stay in Time.</p>
      </div>
      <div class="role-cards">
        <button class="role-card" (click)="goStudent()">
          <span class="material-icons">school</span>
          <span>I'm a Student</span>
        </button>
        <button class="role-card" (click)="goAdmin()">
          <span class="material-icons">admin_panel_settings</span>
          <span>I'm an Admin / Staff</span>
        </button>
      </div>
      <p class="note">Please select your role to continue</p>
    </div>
  `,
  styles: [`
    .role-select-page {
      min-height: 100vh; background: #f4f4f4;
      display: flex; flex-direction: column; align-items: center;
    }
    .top-bar { width: 100%; height: 120px; background: var(--maroon); }
    .logo-wrap { margin-top: -40px; text-align: center; z-index: 1; margin-bottom: 16px; }
    .logo-icon {
      width: 90px; height: 90px; border-radius: 50%;
      background: var(--maroon); display: flex; align-items: center;
      justify-content: center; margin: 0 auto 16px; border: 4px solid var(--gold);
    }
    .q-text { color: var(--gold); font-size: 44px; font-weight: 900; }
    .brand { color: var(--maroon); font-size: 28px; font-weight: 800; }
    .tagline { color: var(--gold); font-size: 14px; font-weight: 600; margin-top: 4px; }
    .role-cards { display: flex; flex-direction: column; gap: 16px; margin-top: 32px; width: 300px; }
    .role-card {
      display: flex; align-items: center; gap: 14px;
      padding: 20px 24px; border-radius: 12px;
      background: var(--maroon); color: white;
      font-size: 16px; font-weight: 600;
      border: 2px solid var(--gold); cursor: pointer;
      transition: transform 0.15s, background 0.2s;
    }
    .role-card:hover { transform: scale(1.02); background: var(--maroon-dark); }
    .role-card .material-icons { font-size: 28px; color: var(--gold); }
    .note { margin-top: 24px; color: var(--text-muted); font-size: 13px; }
  `]
})
export class LoginComponent {
  constructor(private router: Router) {}
  goStudent() { this.router.navigate(['/user/login']); }
  goAdmin()   { this.router.navigate(['/dashboard']); }
}