import { Component } from '@angular/core';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [SidebarComponent],
  template: `
    <div class="page-shell">
      <app-sidebar></app-sidebar>
      <div class="page-body">
        <header class="page-header">
          <h1>About</h1>
          <div class="header-icons">
            <span class="material-icons">notifications</span>
            <span class="material-icons">account_circle</span>
          </div>
        </header>
        <div class="page-content">
          <div class="about-card card">
            <div class="logo-row">
              <div class="logo-mark"><span class="q">Q</span></div>
              <div>
                <h2 class="app-name">Liceo Q-jump</h2>
                <p class="app-tagline">Skip the Line. Stay in Time.</p>
              </div>
            </div>
            <p class="app-desc">
              Liceo Q-Jump is a campus-based digital queuing platform developed for Liceo de Cagayan University.
              It enables students to remotely secure, monitor, and manage their positions in university office
              lines — eliminating physical lobby congestion and improving time management for both students and staff.
            </p>
            <hr />
            <div class="info-grid">
              <div class="info-item"><span class="info-label">Version</span><span class="info-val">1.0.0</span></div>
              <div class="info-item"><span class="info-label">Institution</span><span class="info-val">Liceo de Cagayan University</span></div>
              <div class="info-item"><span class="info-label">Subject</span><span class="info-val">Application Development and Emerging Trends</span></div>
              <div class="info-item"><span class="info-label">Section</span><span class="info-val">BSIT2-1 — Group 9</span></div>
            </div>
            <hr />
            <div class="team-section">
              <h3>Developers</h3>
              <div class="team-list">
                <div class="team-member"><span class="material-icons">person</span> Josh Daniel Uy</div>
                <div class="team-member"><span class="material-icons">person</span> Jhonmark Lumacang</div>
                <div class="team-member"><span class="material-icons">person</span> Leunel Valmoria</div>
              </div>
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
    .page-body { margin-left: 240px; flex: 1; display: flex; flex-direction: column; padding-bottom: 36px; }
    .page-header { background: var(--bg-card); padding: 18px 30px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); }
    .page-header h1 { font-size: 22px; font-weight: 800; }
    .header-icons { display: flex; gap: 16px; }
    .header-icons .material-icons { font-size: 26px; cursor: pointer; }
    .page-content { padding: 24px 30px; }
    .card { background: var(--bg-card); border-radius: 10px; }
    .about-card { padding: 32px; max-width: 700px; display: flex; flex-direction: column; gap: 20px; }
    .logo-row { display: flex; align-items: center; gap: 20px; }
    .logo-mark { width: 64px; height: 64px; border-radius: 50%; background: var(--maroon); border: 3px solid var(--gold); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .logo-mark .q { color: var(--gold); font-size: 32px; font-weight: 900; }
    .app-name { font-size: 24px; font-weight: 800; color: var(--maroon); }
    .app-tagline { color: var(--gold); font-size: 14px; font-weight: 600; margin-top: 2px; }
    .app-desc { font-size: 14px; line-height: 1.8; color: var(--text-medium); }
    hr { border: none; border-top: 1px solid var(--border); }
    .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    .info-item { display: flex; flex-direction: column; gap: 3px; }
    .info-label { font-size: 12px; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; }
    .info-val { font-size: 14px; font-weight: 600; }
    .team-section h3 { font-size: 16px; font-weight: 700; margin-bottom: 12px; }
    .team-list { display: flex; flex-direction: column; gap: 10px; }
    .team-member { display: flex; align-items: center; gap: 10px; font-size: 14px; font-weight: 500; padding: 10px 14px; background: var(--bg-light); border-radius: 8px; }
    .team-member .material-icons { color: var(--maroon); }
    .status-bar { position: fixed; bottom: 0; left: 0; right: 0; height: 36px; background: #fff; border-top: 1px solid var(--border); display: flex; align-items: center; padding: 0 24px; font-size: 13px; gap: 6px; z-index: 50; }
    .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--gold); display: inline-block; }
  `]
})
export class AboutComponent {}