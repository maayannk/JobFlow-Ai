import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../services/notification.service';

@Component({
  selector: 'app-modern-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="notif.modal() as config" class="modal-overlay d-flex align-items-center justify-content-center" (click)="notif.closeModal()">
      <div class="modal-content-modern shadow-lg border-0 overflow-hidden w-100" 
           [ngClass]="{'modal-md': config.type !== 'detail', 'modal-lg': config.type === 'detail'}"
           (click)="$event.stopPropagation()">

        
        <!-- Header with Close Button -->
        <div class="d-flex justify-content-end p-4 position-absolute w-100" style="z-index: 10;">
          <button (click)="notif.closeModal()" class="btn-close-modern">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>

        <div class="modal-body p-5">
          <!-- Standard Icon-based Layout (Success, Error, Confirm, etc.) -->
          <div *ngIf="config.type !== 'detail'" class="d-flex flex-column align-items-center text-center">
            <div class="icon-wrapper mb-4" [ngClass]="config.type">
              <i class="bi" [ngClass]="{
                'bi-check-circle-fill': config.type === 'success',
                'bi-exclamation-triangle-fill': config.type === 'error' || config.type === 'confirm',
                'bi-info-circle-fill': config.type === 'info',
                'bi-exclamation-circle-fill': config.type === 'warning'
              }"></i>
            </div>
            <h3 class="h4 fw-bold text-dark mb-2 font-heading">{{ config.title }}</h3>
            <p class="text-secondary mb-5 small fw-medium">{{ config.message }}</p>
            
            <div class="d-flex gap-3 w-100">
              <button *ngIf="config.type === 'confirm'" (click)="notif.cancelAction()" class="btn-modern flex-1">
                {{ config.cancelText || 'Decline' }}
              </button>
              <button (click)="config.type === 'confirm' ? notif.confirmAction() : notif.closeModal()" 
                      class="btn-modern btn-modern-primary flex-1">
                {{ config.confirmText || (config.type === 'confirm' ? 'Confirm' : 'Acknowledge') }}
              </button>
            </div>
          </div>

          <!-- Job Intelligence (Detail) Layout -->
          <div *ngIf="config.type === 'detail'" class="job-intelligence">
             <div class="d-flex align-items-center gap-3 mb-5 pb-4 border-bottom">
                <div class="bg-light rounded-4 d-flex align-items-center justify-content-center border" style="width: 56px; height: 56px;">
                  <i class="bi bi-cpu-fill fs-3 text-stone-400"></i>
                </div>
                <div>
                  <h3 class="h4 fw-bold text-dark mb-0 font-heading">Job Intelligence</h3>
                  <p class="text-xs text-muted mb-0 fw-bold text-uppercase tracking-widest opacity-60">Deep Record Analysis</p>
                </div>
             </div>

             <div class="row g-5">
                <div class="col-md-7">
                  <div class="info-group mb-5">
                    <p class="text-xs text-muted fw-bold text-uppercase tracking-widest mb-3">Professional Opportunity</p>
                    <h4 class="h5 fw-bold text-dark mb-3">{{ config.data.title }}</h4>
                    <div class="d-flex gap-2 flex-wrap">
                      <span class="badge status-pill status-new border">API:{{ config.data.id }}</span>
                      <span class="badge status-pill status-contacted border">{{ config.data.company }}</span>
                    </div>
                  </div>

                  <div class="info-group">
                    <p class="text-xs text-muted fw-bold text-uppercase tracking-widest mb-3">Contact Logic Analysis</p>
                    <div class="bg-light rounded-4 p-4 border border-dashed">
                      <div class="d-flex align-items-center gap-3 mb-3">
                         <i class="bi bi-envelope-at-fill text-stone-400 fs-5"></i>
                         <p class="mb-0 font-monospace small fw-bold text-stone-600">{{ config.data.hr_email || 'FALLBACK PROTOCOL ACTIVE' }}</p>
                      </div>
                      <p class="text-xs text-muted mb-0">System identified this as the primary outreach endpoint. Verification status: <span class="text-success fw-bold">Active</span></p>
                    </div>
                  </div>
                </div>

                <div class="col-md-5">
                  <div class="info-group mb-5">
                    <p class="text-xs text-muted fw-bold text-uppercase tracking-widest mb-3">System Properties</p>
                    <div class="d-flex flex-column gap-3">
                       <div class="d-flex justify-content-between border-bottom pb-2">
                          <span class="text-xs text-secondary">Discovery Date</span>
                          <span class="text-xs fw-bold text-dark">{{ config.data.created_at | date:'mediumDate' }}</span>
                       </div>
                        <div class="d-flex justify-content-between border-bottom pb-2">
                          <span class="text-xs text-secondary">Current Status</span>
                          <span class="text-xs fw-bold text-dark">
                            {{ config.data.status === 'NEW' ? 'NEW' : (config.data.status === 'CONTACTED' ? 'SENT' : 'NO EMAIL') }}
                          </span>
                        </div>

                       <div class="d-flex justify-content-between border-bottom pb-2">
                          <span class="text-xs text-secondary">Location Logic</span>
                          <span class="text-xs fw-bold text-dark">{{ config.data.location || 'Distributed' }}</span>
                       </div>
                    </div>
                  </div>

                  <a [href]="config.data.job_link" target="_blank" class="btn-modern btn-modern-primary w-100 justify-content-center py-3">
                    <i class="bi bi-box-arrow-up-right me-2"></i>
                    Open Origin URL
                  </a>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(45, 42, 38, 0.4);
      backdrop-filter: blur(8px);
      z-index: 9999;
    }
    .modal-content-modern {
      background: var(--app-bg);
      border: 1px solid var(--app-border);
      border-radius: 2rem;
      position: relative;
      box-shadow: var(--shadow-lg);
    }
    .modal-md { max-width: 440px; width: 90%; }
    .modal-lg { max-width: 800px; width: 95%; }

    .btn-close-modern {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 1px solid var(--app-border);
      background: white;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-muted);
      transition: var(--transition-standard);
      box-shadow: var(--shadow-sm);
    }
    .btn-close-modern:hover {
      background: var(--app-sidebar-bg);
      color: var(--text-primary);
      transform: rotate(90deg);
    }

    .icon-wrapper {
      width: 72px;
      height: 72px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
    }
    .icon-wrapper.success { background: #ECFDF5; color: var(--color-success); }
    .icon-wrapper.error { background: #FEF2F2; color: var(--color-danger); }
    .icon-wrapper.confirm { background: #FFF7ED; color: var(--color-warning); }
    .icon-wrapper.info { background: #F0F9FF; color: #0EA5E9; }
    .icon-wrapper.warning { background: #FFFBEB; color: var(--color-warning); }
  `]
})
export class ModernModalComponent {
  protected notif = inject(NotificationService);
}
