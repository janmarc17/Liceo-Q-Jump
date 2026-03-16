import { Component } from '@angular/core';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-help-support',
  standalone: true,
  imports: [SidebarComponent],
  template: `
    <div class="page-shell">
      <app-sidebar></app-sidebar>
      <div class="page-body">
        <header class="page-header">
          <h1>Help &amp; Support</h1>
          <div class="header-icons">
            <span class="material-icons">notifications</span>
            <span class="material-icons">account_circle</span>
          </div>
        </header>
        <div class="page-content">
          <div class="help-card card">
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
              <div><p class="label">Location</p><p class="val">Rodelsa Hall, Liceo de Cagayan University</p></div>
            </div>
            <div class="help-item">
              <span class="material-icons icon">schedule</span>
              <div><p class="label">Office Hours</p><p class="val">Monday – Friday, 8:00 AM – 5:00 PM</p></div>
            </div>
          </div>
        </div>
      </div>
      <footer class="status-bar">
        <span class="dot"></span> Live Queue Updates
        <span class="dot" style="margin-left:20px"></span> All numbers are served live
      </footer>
    </div>
  `,
  styles: [`
    .page-shell { display: flex; min-height: 100vh; background: var(--bg-light); }
    .page-body { margin-left: 240px; flex: 1; padding-bottom: 36px; }
    .page-header { background: var(--bg-card); padding: 18px 30px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); }
    .page-header h1 { font-size: 22px; font-weight: 800; }
    .header-icons { display: flex; gap: 16px; }
    .header-icons .material-icons { font-size: 26px; cursor: pointer; }
    .page-content { padding: 24px 30px; }
    .card { background: var(--bg-card); border-radius: 10px; }
    .help-card { padding: 24px; max-width: 600px; display: flex; flex-direction: column; gap: 16px; }
    .help-item { display: flex; align-items: flex-start; gap: 16px; padding: 16px; background: var(--bg-light); border-radius: 10px; border: 1px solid var(--border); }
    .icon { color: var(--maroon); font-size: 26px; margin-top: 2px; }
    .label { font-size: 12px; color: var(--text-muted); margin-bottom: 2px; }
    .val { font-size: 14px; font-weight: 600; }
    .status-bar { position: fixed; bottom: 0; left: 0; right: 0; height: 36px; background: #fff; border-top: 1px solid var(--border); display: flex; align-items: center; padding: 0 24px; font-size: 13px; gap: 6px; z-index: 50; }
    .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--gold); display: inline-block; }
  `]
})
export class HelpSupportComponent {}