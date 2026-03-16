import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-help',
  standalone: true,
  imports: [],
  template: `
    <div class="shell">
      <header class="top-nav">
        <div class="nav-logo">
          <div class="nav-logo-icon"><span class="q">Q</span></div>
          <span class="nav-brand">Liceo Q-jump</span>
        </div>
        <button class="back-btn" (click)="back()">
          <span class="material-icons">arrow_back</span>
        </button>
      </header>
      <div class="page-body">
        <h2 class="page-title">Help</h2>
        <hr class="divider" />
        <div class="help-list">
          <div class="help-item">
            <span class="material-icons icon">mail</span>
            <div><p class="label">Email Support</p><p class="val">support&#64;liceo.edu.ph</p></div>
          </div>
          <div class="help-item">
            <span class="material-icons icon">phone</span>
            <div><p class="label">Phone</p><p class="val">(088) 123-4567</p></div>
          </div>
          <div class="help-item">
            <span class="material-icons icon">location_on</span>
            <div><p class="label">Office Location</p><p class="val">Rodelsa Hall, Liceo de Cagayan University</p></div>
          </div>
          <div class="help-item">
            <span class="material-icons icon">schedule</span>
            <div><p class="label">Office Hours</p><p class="val">Monday – Friday, 8:00 AM – 5:00 PM</p></div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .shell { min-height: 100vh; max-width: 430px; margin: 0 auto; background: #fff; }
    .top-nav {
      background: #fff; padding: 14px 20px; display: flex;
      align-items: center; justify-content: space-between;
      box-shadow: 0 2px 6px rgba(0,0,0,0.06);
    }
    .nav-logo { display: flex; align-items: center; gap: 10px; }
    .nav-logo-icon {
      width: 38px; height: 38px; border-radius: 50%;
      background: var(--maroon); border: 2px solid var(--gold);
      display: flex; align-items: center; justify-content: center;
    }
    .nav-logo-icon .q { color: var(--gold); font-weight: 900; font-size: 18px; }
    .nav-brand { font-size: 16px; font-weight: 700; }
    .back-btn { background: transparent; }
    .back-btn .material-icons { font-size: 24px; }
    .page-body { padding: 20px; }
    .page-title { font-size: 18px; font-weight: 700; margin-bottom: 8px; }
    .divider { border: none; border-top: 1px solid var(--border); margin-bottom: 20px; }
    .help-list { display: flex; flex-direction: column; gap: 16px; }
    .help-item {
      display: flex; align-items: flex-start; gap: 16px; padding: 16px;
      background: #f8f8f8; border-radius: 10px; border: 1px solid var(--border);
    }
    .icon { color: var(--maroon); font-size: 26px; margin-top: 2px; }
    .label { font-size: 12px; color: var(--text-muted); margin-bottom: 2px; }
    .val { font-size: 14px; font-weight: 600; }
  `]
})
export class UserHelpComponent {
  constructor(private router: Router) {}
  back() { this.router.navigate(['/user/home']); }
}