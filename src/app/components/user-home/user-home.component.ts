import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { Subscription } from 'rxjs';
import { QueueService } from '../../services/queue.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-user-home',
  standalone: true,
  imports: [NgIf, RouterLink],
  templateUrl: './user-home.component.html',
  styleUrls: ['./user-home.component.css']
})
export class UserHomeComponent implements OnInit, OnDestroy {
  nowServing = 0;
  myQueueNumber: number | null = null;
  peopleAhead = 0;
  estimatedWait = 0;
  totalInQueue = 0;
  menuOpen = false;
  private sub!: Subscription;

  constructor(
    private queueService: QueueService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.sub = this.queueService.nowServing$.subscribe(n => {
      this.nowServing = n;
      this.peopleAhead   = this.queueService.getPeopleAhead();
      this.estimatedWait = this.queueService.getEstimatedWait();
      this.totalInQueue  = this.queueService.getTotalInQueue();
    });
    this.myQueueNumber = this.queueService.getStudentQueueNumber();
    this.peopleAhead   = this.queueService.getPeopleAhead();
    this.estimatedWait = this.queueService.getEstimatedWait();
    this.totalInQueue  = this.queueService.getTotalInQueue();
  }

  ngOnDestroy() { this.sub?.unsubscribe(); }

  getQueue() {
    const num = this.queueService.joinQueue('Registrar');
    this.myQueueNumber = num;
    this.peopleAhead   = this.queueService.getPeopleAhead();
    this.estimatedWait = this.queueService.getEstimatedWait();
    this.totalInQueue  = this.queueService.getTotalInQueue();
  }

  viewStatus()  { this.router.navigate(['/user/my-queue']); }
  toggleMenu()  { this.menuOpen = !this.menuOpen; }
  goGuide()     { this.router.navigate(['/user/guide']); this.menuOpen = false; }
  goHelp()      { this.router.navigate(['/user/help']);  this.menuOpen = false; }
  logout()      { this.authService.logout(); }

  pad(n: number | null): string { return n ? String(n).padStart(3, '0') : '000'; }
}