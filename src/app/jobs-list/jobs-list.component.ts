import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, Job } from '../services/api.service';
import { NotificationService } from '../services/notification.service';
import { App } from '../app';

@Component({
  selector: 'app-jobs-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './jobs-list.component.html',
  styleUrl: './jobs-list.component.css'
})
export class JobsListComponent implements OnInit {
  private apiService = inject(ApiService);
  private notificationService = inject(NotificationService);
  private app = inject(App);
  jobs = signal<Job[]>([]);
  searchTerm = signal('');
  statusFilter = signal<string>('ALL');
  limit = signal<number>(50);

  filteredJobs = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const status = this.statusFilter();
    
    return this.jobs().filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(term) || job.company.toLowerCase().includes(term);
      const matchesStatus = status === 'ALL' || job.status === status;
      return matchesSearch && matchesStatus;
    });
  });

  ngOnInit() {

    this.loadJobs();
  }

  loadJobs() {
    console.log(`JobsList: Fetching ${this.limit()} jobs from API...`);
    this.app.isLoading.set(true);
    this.apiService.getJobs(this.limit()).subscribe({
      next: (data) => {
        console.log('JobsList: Received jobs:', data);
        this.jobs.set(data);
        this.app.isLoading.set(false);
      },
      error: (err) => {
        console.error('JobsList: API Error:', err);
        this.app.isLoading.set(false);
      }
    });
  }

  isEmailSent(job: Job): boolean {
    return !!job.Outreaches?.some(o => o.email_sent);
  }

  openJobDetail(job: Job) {
    this.notificationService.showDetail(job.title, job);
  }

  resendEmail(job: Job) {
    this.notificationService.showConfirm({
      title: 'Initiate Re-Dispatch?',
      message: `Confirming re-dispatch protocol for ${job.company}. Ensure your contact logic is accurate.`,
      confirmText: 'Execute Protocol',
      cancelText: 'Cancel Dispatch',
      onConfirm: () => {
        this.app.isLoading.set(true);
        this.apiService.resendEmail(job.id).subscribe({
          next: (res) => {
            this.app.isLoading.set(false);
            this.notificationService.showModal({
              title: 'Dispatch Successful',
              message: `The outreach protocol has been successfully re-fired to ${job.company}.`,
              type: 'success'
            });
            this.loadJobs();
          },
          error: (err) => {
            this.app.isLoading.set(false);
            this.notificationService.showModal({
              title: 'Dispatch Interrupted',
              message: `System failure during re-dispatch: ${err.message}`,
              type: 'error'
            });
          }
        });
      }
    });
  }
}


