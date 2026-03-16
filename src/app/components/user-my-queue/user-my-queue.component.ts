import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor, NgClass } from '@angular/common';
import { QueueService } from '../../services/queue.service';

@Component({
  selector: 'app-user-my-queue',
  standalone: true,
  imports: [RouterLink, NgFor, NgClass],
  templateUrl: './user-my-queue.component.html',
  styleUrls: ['./user-my-queue.component.css']
})
export class UserMyQueueComponent implements OnInit {
  queueNumber = '015';
  counter = 'Registrar';
  timeJoined = '9:45AM';
  history: { number: string; status: string }[] = [];

  constructor(private queueService: QueueService) {}

  ngOnInit() {
    const num = this.queueService.getStudentQueueNumber();
    if (num) this.queueNumber = String(num).padStart(3, '0');
    this.history = this.queueService.getStudentHistory();
  }

  getStatusClass(s: string): string { return s.toLowerCase(); }
}