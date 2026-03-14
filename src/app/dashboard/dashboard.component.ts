import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, Job } from '../services/api.service';
import { NotificationService } from '../services/notification.service';
import { App } from '../app';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  private apiService = inject(ApiService);
  private notificationService = inject(NotificationService);
  private app = inject(App);
  
  jobs = signal<Job[]>([]);
  isScraping = signal(false);
  systemHealth = signal<any>(null);
  
  // Computed stats for perfect UI synchronization
  totalJobs = computed(() => this.jobs().length);
  totalContacted = computed(() => this.jobs().filter(j => j.status === 'CONTACTED').length);
  totalSkipped = computed(() => this.jobs().filter(j => j.status === 'SKIPPED_NO_EMAIL').length);

  recentJobs = computed(() => {
    return [...this.jobs()].sort((a, b) => 
      new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime()
    ).slice(0, 6);
  });

  graphData = computed(() => {
    const history = this.systemHealth()?.daysHistory || [];
    if (history.length === 0) return { path: '', points: [], labels: [] };

    const maxCount = Math.max(...history.map((h: any) => h.count), 5); // Min height of 5
    const width = 100; // SVG viewBox width
    const height = 40; // SVG viewBox height
    const padding = 5;

    const points = history.map((h: any, i: number) => {
      const x = padding + (i * (width - 2 * padding) / (history.length - 1));
      const y = height - padding - (h.count * (height - 2 * padding) / maxCount);
      return { x, y, count: h.count, date: h.date };
    });

    const path = points.reduce((acc: string, p: any, i: number) => {
      return i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
    }, '');

    return { path, points, maxCount };
  });

  ngOnInit() {
    this.loadData();
    this.loadHealth();
    // Refresh health every 30 seconds
    setInterval(() => this.loadHealth(), 100000);
  }

  loadHealth() {
    this.apiService.getSystemHealth().subscribe({
      next: (health) => this.systemHealth.set(health),
      error: (err) => console.error('Health fetch failed:', err)
    });
  }

  loadData() {

    console.log('Dashboard: Fetching jobs from API...');
    this.app.isLoading.set(true);
    this.apiService.getJobs().subscribe({
      next: (data) => {
        console.log('Dashboard: Received jobs:', data);
        this.jobs.set(data);
        this.app.isLoading.set(false);
      },
      error: (err) => {
        console.error('Dashboard: API Error:', err);
        this.app.isLoading.set(false);
      }
    });
  }

  triggerScraper() {
    this.isScraping.set(true);
    this.app.isLoading.set(true);
    this.apiService.triggerScrape({ keywords: 'MERN MEAN stack developer' }).subscribe({
      next: (res) => {
        this.isScraping.set(false);
        this.app.isLoading.set(false);
        this.notificationService.showModal({
          title: 'Intelligence Synchronized',
          message: `The insight engine successfully indexed ${res.newJobsFound} new professional discoveries into your treasury.`,
          type: 'success'
        });
        this.loadData();
      },
      error: (err) => {
        this.isScraping.set(false);
        this.app.isLoading.set(false);
        this.notificationService.showModal({
          title: 'Discovery Failed',
          message: 'The insight engine encountered a synchronization interruption. Please verify network integrity.',
          type: 'error'
        });
        console.error(err);
      }
    });
  }
}



