import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface QueueEntry {
  number: string;
  name: string;
  type: string;
  location: string;
  status: 'Waiting' | 'Notified' | 'Served' | 'Skipped';
  time: string;
  servedAt?: string;
}

@Injectable({ providedIn: 'root' })
export class QueueService {
  private nowServingSubject = new BehaviorSubject<number>(25);
  nowServing$ = this.nowServingSubject.asObservable();

  private studentQueueNumber: number | null = 28;
  private lastIssuedNumber = 44;

  private activeQueue: QueueEntry[] = [
    { number: '026', name: 'Juan dela Cruz',  type: 'Cashier',    location: 'Window 2', status: 'Waiting',  time: '3 mins'  },
    { number: '027', name: 'Maria Santos',    type: 'Registrar',  location: 'Window 4', status: 'Notified', time: '6 mins'  },
    { number: '028', name: 'Carlo Reyes',     type: 'Cashier',    location: 'Window 5', status: 'Waiting',  time: '9 mins'  },
    { number: '029', name: 'Ana Lim',         type: 'Registrar',  location: 'Window 2', status: 'Waiting',  time: '12 mins' },
    { number: '030', name: 'Ben Torres',      type: 'Counseling', location: 'Window 6', status: 'Waiting',  time: '15 mins' },
    { number: '031', name: 'Rosa Garcia',     type: 'Cashier',    location: 'Window 1', status: 'Waiting',  time: '18 mins' },
    { number: '032', name: 'Lito Reyes',      type: 'Registrar',  location: 'Window 3', status: 'Waiting',  time: '21 mins' },
  ];

  private historyQueue: QueueEntry[] = [
    { number: '012', name: 'Juan dela Cruz', type: 'Cashier',    location: 'Window 2', status: 'Served', time: '12 mins', servedAt: '9:45am' },
    { number: '013', name: 'Maria Santos',   type: 'Registrar',  location: 'Window 4', status: 'Served', time: '6 mins',  servedAt: '9:40am' },
    { number: '014', name: 'Carlo Reyes',    type: 'Cashier',    location: 'Window 5', status: 'Served', time: '10 mins', servedAt: '9:33am' },
    { number: '015', name: 'Ana Lim',        type: 'Registrar',  location: 'Window 2', status: 'Served', time: '5 mins',  servedAt: '9:29am' },
    { number: '016', name: 'Ben Torres',     type: 'Counseling', location: 'Window 6', status: 'Served', time: '16 mins', servedAt: '9:12am' },
    { number: '017', name: 'Rosa Garcia',    type: 'Cashier',    location: 'Window 1', status: 'Served', time: '8 mins',  servedAt: '9:01am' },
  ];

  private studentHistory = [
    { number: '001', status: 'Served'    },
    { number: '056', status: 'Cancelled' },
    { number: '156', status: 'Missed'    },
  ];

  getNowServing(): number { return this.nowServingSubject.value; }

  callNext(): void {
    this.nowServingSubject.next(this.nowServingSubject.value + 1);
    if (this.activeQueue.length > 0) {
      const served = this.activeQueue.shift()!;
      served.status = 'Served';
      served.servedAt = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
      this.historyQueue.unshift(served);
    }
  }

  resetQueue(): void {
    this.nowServingSubject.next(1);
    this.lastIssuedNumber = 1;
    this.studentQueueNumber = null;
    this.activeQueue = [];
  }

  getActiveQueue(): QueueEntry[] { return [...this.activeQueue]; }
  getHistoryQueue(): QueueEntry[] { return [...this.historyQueue]; }
  getLastIssued(): number { return this.lastIssuedNumber; }
  getTotalInQueue(): number { return this.activeQueue.length; }

  skipEntry(number: string): void {
    const idx = this.activeQueue.findIndex(e => e.number === number);
    if (idx > -1) {
      this.activeQueue[idx].status = 'Skipped';
      const removed = this.activeQueue.splice(idx, 1)[0];
      this.historyQueue.unshift(removed);
    }
  }

  getStudentQueueNumber(): number | null { return this.studentQueueNumber; }

  joinQueue(department: string): number {
    this.lastIssuedNumber++;
    this.studentQueueNumber = this.lastIssuedNumber;
    const newEntry: QueueEntry = {
      number: String(this.lastIssuedNumber).padStart(3, '0'),
      name: 'My Ticket',
      type: department,
      location: 'Window A',
      status: 'Waiting',
      time: '0 mins'
    };
    this.activeQueue.push(newEntry);
    return this.lastIssuedNumber;
  }

  cancelStudentQueue(): void { this.studentQueueNumber = null; }

  getPeopleAhead(): number {
    if (!this.studentQueueNumber) return 0;
    const myIndex = this.activeQueue.findIndex(
      e => parseInt(e.number) === this.studentQueueNumber
    );
    return myIndex >= 0 ? myIndex : 0;
  }

  getEstimatedWait(): number { return this.getPeopleAhead() * 3; }
  getStudentHistory() { return this.studentHistory; }
}