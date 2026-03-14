import { Injectable, signal } from '@angular/core';

export interface ModalConfig {
  title: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning' | 'confirm' | 'detail';
  confirmText?: string;
  cancelText?: string;
  data?: any; // For job intelligence data
  onConfirm?: () => void;
  onCancel?: () => void;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private modalState = signal<ModalConfig | null>(null);
  
  // Publicly readable signal
  modal = this.modalState.asReadonly();

  showModal(config: ModalConfig) {
    this.modalState.set(config);
  }

  showConfirm(config: Omit<ModalConfig, 'type'>) {
    this.modalState.set({ ...config, type: 'confirm' });
  }

  showDetail(title: string, data: any) {
    this.modalState.set({ title, message: '', type: 'detail', data });
  }

  closeModal() {
    this.modalState.set(null);
  }

  confirmAction() {
    const current = this.modalState();
    if (current?.onConfirm) current.onConfirm();
    this.closeModal();
  }

  cancelAction() {
    const current = this.modalState();
    if (current?.onCancel) current.onCancel();
    this.closeModal();
  }
}
