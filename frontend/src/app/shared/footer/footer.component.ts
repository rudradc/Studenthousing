import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <footer class="bg-white border-t border-slate-200 text-slate-900 pt-16 pb-12 px-4 md:px-12 lg:px-16 mt-20">
      <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        
        <!-- Brand & Mission -->
        <div class="space-y-4 md:col-span-1">
          <a routerLink="/" class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-600/20">
              <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2L3 6v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-5.45 9-12V6l-9-4zm0 4.18l5 2.22v4.6c0 3.27-2.13 6.36-5 7.37-2.87-1.01-5-4.1-5-7.37V8.4l5-2.22z"/>
              </svg>
            </div>
            <div class="flex items-baseline">
              <span class="text-lg font-extrabold tracking-tight text-slate-900">Campus</span>
              <span class="text-lg font-extrabold tracking-tight text-indigo-600 ml-0.5">Haven</span>
            </div>
          </a>

          <p class="text-xs text-slate-500 leading-relaxed">
            CampusHaven is the premier verified student housing marketplace connecting students with verified PG, hostel, and flat owners near major universities across India.
          </p>

          <div class="text-[11px] text-slate-400 font-mono">
            © 2026 CampusHaven Inc. All Rights Reserved.
          </div>
        </div>

        <!-- Student Links -->
        <div class="space-y-3">
          <h4 class="font-bold text-slate-900 text-xs uppercase tracking-wider">For Students</h4>
          <ul class="space-y-2 text-xs text-slate-600">
            <li><a routerLink="/explore" class="hover:text-slate-900 transition-colors">Explore Housing</a></li>
            <li><a routerLink="/explore" [queryParams]="{category: 'PG'}" class="hover:text-slate-900 transition-colors">Verified PGs</a></li>
            <li><a routerLink="/explore" [queryParams]="{category: 'HOSTEL'}" class="hover:text-slate-900 transition-colors">Student Hostels</a></li>
            <li><a routerLink="/explore" [queryParams]="{category: 'FLAT', max_rent: 8000}" class="hover:text-slate-900 transition-colors">Minimal Price Student Flats</a></li>
            <li><a routerLink="/student" class="hover:text-slate-900 transition-colors">My Bookings & QR Payments</a></li>
          </ul>
        </div>

        <!-- Landlord Links -->
        <div class="space-y-3">
          <h4 class="font-bold text-slate-900 text-xs uppercase tracking-wider">For Landlords</h4>
          <ul class="space-y-2 text-xs text-slate-600">
            <li><a routerLink="/owner" class="hover:text-slate-900 transition-colors">List Your Property</a></li>
            <li><a routerLink="/owner" class="hover:text-slate-900 transition-colors">Owner Dashboard & UPI QR</a></li>
            <li><a routerLink="/owner" class="hover:text-slate-900 transition-colors">Booking Approvals</a></li>
            <li><a routerLink="/owner" class="hover:text-slate-900 transition-colors">KYC Document Verification</a></li>
          </ul>
        </div>

        <!-- Top Campuses -->
        <div class="space-y-3">
          <h4 class="font-bold text-slate-900 text-xs uppercase tracking-wider">Top Campuses</h4>
          <ul class="space-y-2 text-xs text-slate-600">
            <li><a routerLink="/explore" [queryParams]="{q: 'Mohali'}" class="hover:text-slate-900 transition-colors">Mohali (Chandigarh Univ)</a></li>
            <li><a routerLink="/explore" [queryParams]="{q: 'Manipal'}" class="hover:text-slate-900 transition-colors">Manipal (MAHE Campus)</a></li>
            <li><a routerLink="/explore" [queryParams]="{q: 'Delhi'}" class="hover:text-slate-900 transition-colors">Delhi (DU North Campus)</a></li>
            <li><a routerLink="/explore" [queryParams]="{q: 'Bangalore'}" class="hover:text-slate-900 transition-colors">Bangalore (IISc Mathikere)</a></li>
            <li><a routerLink="/explore" [queryParams]="{q: 'Mumbai'}" class="hover:text-slate-900 transition-colors">Mumbai (Powai Lake)</a></li>
          </ul>
        </div>

      </div>
    </footer>
  `
})
export class FooterComponent {}
