import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf, NgClass, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { QueueService, QueueEntry } from '../../services/queue.service';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-queue-management',
  standalone: true,
  imports: [SidebarComponent, NgFor, NgIf, NgClass, FormsModule, DecimalPipe],
  templateUrl: './queue-management.component.html',
  styleUrls: ['./queue-management.component.css']
})
export class QueueManagementComponent implements OnInit {
  nowServing = 0;
  upcomingNumber = '';
  allEntries: QueueEntry[] = [];
  filtered: QueueEntry[] = [];
  searchTerm = '';
  locationFilter = 'All Locations';
  typeFilter = 'All Types';
  currentPage = 1;
  pageSize = 7;

  constructor(private queueService: QueueService) {}

  ngOnInit() {
    this.nowServing = this.queueService.getNowServing();
    this.allEntries = this.queueService.getActiveQueue();
    this.upcomingNumber = this.allEntries[1]?.number ?? '';
    this.applyFilters();
  }

  applyFilters() {
    let data = [...this.allEntries];
    if (this.searchTerm) {
      const t = this.searchTerm.toLowerCase();
      data = data.filter(e =>
        e.name.toLowerCase().includes(t) || e.number.includes(t) || e.type.toLowerCase().includes(t)
      );
    }
    if (this.locationFilter !== 'All Locations') data = data.filter(e => e.location === this.locationFilter);
    if (this.typeFilter !== 'All Types')         data = data.filter(e => e.type === this.typeFilter);
    this.filtered = data;
    this.currentPage = 1;
  }

  get pagedEntries(): QueueEntry[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filtered.slice(start, start + this.pageSize);
  }

  get totalPages(): number { return Math.ceil(this.filtered.length / this.pageSize); }

  callNext() {
    this.queueService.callNext();
    this.nowServing  = this.queueService.getNowServing();
    this.allEntries  = this.queueService.getActiveQueue();
    this.upcomingNumber = this.allEntries[1]?.number ?? '';
    this.applyFilters();
  }

  skip(number: string) {
    if (confirm(`Skip ticket #${number}?`)) {
      this.queueService.skipEntry(number);
      this.allEntries = this.queueService.getActiveQueue();
      this.applyFilters();
    }
  }

  endQueue() {
    if (confirm('End the queue session?')) {
      this.queueService.resetQueue();
      this.allEntries = [];
      this.applyFilters();
    }
  }

  prevPage() { if (this.currentPage > 1) this.currentPage--; }
  nextPage() { if (this.currentPage < this.totalPages) this.currentPage++; }

  get showingText(): string {
    const start = (this.currentPage - 1) * this.pageSize + 1;
    const end   = Math.min(this.currentPage * this.pageSize, this.filtered.length);
    return `Showing ${start} to ${end} of ${this.filtered.length}`;
  }

  statusClass(s: string): string { return s.toLowerCase(); }
}