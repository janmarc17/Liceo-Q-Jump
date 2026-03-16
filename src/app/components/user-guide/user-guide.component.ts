import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-guide',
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
        <h2 class="page-title">Guide</h2>
        <hr class="divider" />
        <ol class="guide-list">
          <li>You only have two options with only one tap. The button below will get your Queue number instantly and the arrow above shows other options.</li>
          <li>Once you received your queue number, you may wait till the current number reached to your queue number. You can check your queue status to see who you're ahead and the estimated time when it reaches your queue number.</li>
          <li>Once your queue number is called, you must proceed to the Rodelsa Hall immediately. If you missed your Queue, you may try again and for some students who will try to mess with the system will receive a cooldown penalty of 1 day.</li>
          <li>When there are no Queue numbers available, that means the remaining numbers are occupied and this will reset at (Maximum queue numbers).</li>
        </ol>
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
    .guide-list { padding-left: 20px; display: flex; flex-direction: column; gap: 20px; }
    .guide-list li { font-size: 14px; line-height: 1.7; font-weight: 500; }
  `]
})
export class UserGuideComponent {
  constructor(private router: Router) {}
  back() { this.router.navigate(['/user/home']); }
}