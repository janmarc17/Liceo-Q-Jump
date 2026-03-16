import { Component, OnInit, OnDestroy } from '@angular/core';
import { NgFor } from '@angular/common';
import { Subscription } from 'rxjs';
import { QueueService } from '../../services/queue.service';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [SidebarComponent, NgFor],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, OnDestroy {
  nowServing = 29;
  totalInQueue = 14;
  lastIssued = '044';
  recentlyServed = [
    { num: '#028', ago: 'Just Now'    },
    { num: '#027', ago: '3 mins ago'  },
    { num: '#026', ago: '8 mins ago'  },
    { num: '#025', ago: '12 mins ago' },
    { num: '#024', ago: '15 mins ago' },
  ];
  private sub!: Subscription;

  constructor(private queueService: QueueService) {}

  ngOnInit() {
    this.sub = this.queueService.nowServing$.subscribe(n => {
      this.nowServing = n;
      this.totalInQueue = this.queueService.getTotalInQueue();
    });
    this.totalInQueue = this.queueService.getTotalInQueue();
  }

  ngOnDestroy() { this.sub?.unsubscribe(); }

  callNext() {
    this.queueService.callNext();
    const newNum = '#' + String(this.nowServing - 1).padStart(3, '0');
    this.recentlyServed.unshift({ num: newNum, ago: 'Just Now' });
    this.recentlyServed = this.recentlyServed.slice(0, 5);
  }

  resetQueue() {
    if (confirm('Reset the queue? This will clear all ticket numbers.')) {
      this.queueService.resetQueue();
      this.recentlyServed = [];
    }
  }

  pad(n: number): string { return String(n).padStart(3, '0'); }
}