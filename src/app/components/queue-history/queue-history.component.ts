import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { QueueService, QueueEntry } from '../../services/queue.service';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-queue-history',
  standalone: true,
  imports: [SidebarComponent, NgFor, NgIf, FormsModule],
  templateUrl: './queue-history.component.html',
  styleUrls: ['./queue-history.component.css']
})
export class QueueHistoryComponent implements OnInit {
  allHistory: QueueEntry[] = [];
  filtered: QueueEntry[] = [];
  searchTerm = '';
  locationFilter = 'All Locations';
  typeFilter = 'All Types';
  currentPage = 1;
  pageSize = 7;
  avgWaitTime = 11;

  constructor(private queueService: QueueService) {}

  ngOnInit() {
    this.allHistory = this.queueService.getHistoryQueue();
    this.applyFilters();
  }

  applyFilters() {
    let data = [...this.allHistory];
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

  prevPage() { if (this.currentPage > 1) this.currentPage--; }
  nextPage() { if (this.currentPage < this.totalPages) this.currentPage++; }

  get showingText(): string {
    const start = (this.currentPage - 1) * this.pageSize + 1;
    const end   = Math.min(this.currentPage * this.pageSize, this.filtered.length);
    return `Showing ${start} to ${end} of ${this.filtered.length}`;
  }
}