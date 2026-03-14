import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  job_link: string;
  hr_email: string;
  status: string;
  created_at: string;
  Outreaches?: any[];
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiUrl;

  getJobs(limit?: number): Observable<Job[]> {
    const url = limit ? `${this.baseUrl}/jobs/treasury?limit=${limit}` : `${this.baseUrl}/jobs/treasury`;
    return this.http.get<Job[]>(url);
  }

  triggerScrape(body: any = {}): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/jobs/discovery/initiate`, body);
  }

  resendEmail(jobId: number): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/jobs/dispatch/re-dispatch/${jobId}`, {});
  }

  getSystemHealth(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/jobs/system/health`);
  }
}

