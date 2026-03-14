import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { ModernModalComponent } from './shared/modal.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule, ModernModalComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = signal('frontend');
  isSidebarCollapsed = signal(false);
  isLoading = signal(false);

  toggleSidebar() {
    this.isSidebarCollapsed.update(v => !v);
  }
}

