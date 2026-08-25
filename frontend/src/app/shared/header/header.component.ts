import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { UserRole } from '../../core/models/staynest.models';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="px-4 md:px-12 lg:px-16 pt-5 relative z-50">
      <div class="airbnb-navbar rounded-2xl px-6 py-3 flex items-center justify-between shadow-sm border border-slate-200 bg-white/95">
        
        <!-- LUXURY CAMPUSHAVEN BRAND LOGO -->
        <a routerLink="/" class="flex items-center gap-2.5 group cursor-pointer">
          <!-- Architectural Campus Shield SVG Logo -->
          <div class="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-600/20 group-hover:bg-indigo-700 transition-all duration-300">
            <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <!-- Shield & Modern Building Silhouette -->
              <path d="M12 2L3 6v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-5.45 9-12V6l-9-4zm0 4.18l5 2.22v4.6c0 3.27-2.13 6.36-5 7.37-2.87-1.01-5-4.1-5-7.37V8.4l5-2.22z"/>
              <path d="M10 10h4v6h-4z"/>
            </svg>
          </div>
          
          <div class="flex items-baseline">
            <span class="text-xl font-extrabold tracking-tight text-slate-900">Campus</span>
            <span class="text-xl font-extrabold tracking-tight text-indigo-600 ml-0.5">Haven</span>
          </div>
        </a>

        <!-- Center Nav Links -->
        <nav class="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a routerLink="/" routerLinkActive="text-indigo-600 font-semibold" [routerLinkActiveOptions]="{exact: true}" class="hover:text-slate-900 transition-colors">Story</a>
          <a routerLink="/explore" routerLinkActive="text-indigo-600 font-semibold" class="hover:text-slate-900 transition-colors">Explore Housing</a>
          <a routerLink="/student" routerLinkActive="text-indigo-600 font-semibold" class="hover:text-slate-900 transition-colors">Bookings</a>
          <a routerLink="/owner" routerLinkActive="text-indigo-600 font-semibold" class="hover:text-slate-900 transition-colors">Landlord Portal</a>
          <a routerLink="/admin" routerLinkActive="text-indigo-600 font-semibold" class="hover:text-slate-900 transition-colors">Advisory</a>
        </nav>

        <!-- Right Action Button & Role Switcher -->
        <div class="flex items-center gap-4">
          <!-- Role Switcher -->
          <div class="hidden sm:flex items-center p-1 bg-slate-100/80 rounded-xl border border-slate-200 text-xs">
            <button 
              (click)="switchRole('STUDENT')" 
              [class]="authService.activeRole() === 'STUDENT' ? 'bg-white text-slate-900 font-bold shadow-sm' : 'text-slate-500 hover:text-slate-900'"
              class="px-3 py-1.5 rounded-lg transition-all cursor-pointer">
              Student
            </button>
            <button 
              (click)="switchRole('OWNER')" 
              [class]="authService.activeRole() === 'OWNER' ? 'bg-white text-slate-900 font-bold shadow-sm' : 'text-slate-500 hover:text-slate-900'"
              class="px-3 py-1.5 rounded-lg transition-all cursor-pointer">
              Owner
            </button>
            <button 
              (click)="switchRole('ADMIN')" 
              [class]="authService.activeRole() === 'ADMIN' ? 'bg-white text-slate-900 font-bold shadow-sm' : 'text-slate-500 hover:text-slate-900'"
              class="px-3 py-1.5 rounded-lg transition-all cursor-pointer">
              Admin
            </button>
          </div>

          <a routerLink="/student" class="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-xs font-semibold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-600/20 cursor-pointer">
            Start a Chat
          </a>
        </div>

      </div>
    </header>
  `
})
export class HeaderComponent {
  authService = inject(AuthService);

  switchRole(role: UserRole) {
    this.authService.switchRole(role);
  }
}
