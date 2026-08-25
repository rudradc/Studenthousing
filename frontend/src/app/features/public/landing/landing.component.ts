import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PropertyService } from '../../../core/services/property.service';

interface CharData {
  char: string;
  delay: number;
}

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <!-- FULLSCREEN HERO SECTION WITH UNFILTERED RAW VIDEO BACKGROUND -->
    <div class="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-black text-white">
      
      <!-- Raw Video Background -->
      <video 
        autoplay 
        loop 
        muted 
        playsinline 
        class="absolute inset-0 w-full h-full object-cover z-0">
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4" type="video/mp4">
      </video>

      <!-- Dark gradient overlay over video for perfect contrast -->
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/20 z-0"></div>

      <!-- Hero Content Pushed to Bottom of Viewport -->
      <div class="relative z-10 px-6 md:px-12 lg:px-16 flex-1 flex flex-col justify-end pb-12 lg:pb-16 pt-32">
        
        <div class="w-full lg:grid lg:grid-cols-12 lg:items-end gap-8">
          
          <!-- Left Column: Main Content (col-span-8) -->
          <div class="lg:col-span-7 flex flex-col">
            
            <!-- Character-by-character entrance animated heading -->
            <h1 class="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold mb-4 text-white leading-tight" style="letter-spacing: -0.04em;">
              @for (line of animatedLines; track $index) {
                <div class="block">
                  @for (c of line; track $index) {
                    <span 
                      class="inline-block transition-all ease-out"
                      [style.opacity]="animated ? 1 : 0"
                      [style.transform]="animated ? 'translateX(0)' : 'translateX(-18px)'"
                      [style.transitionDuration]="'500ms'"
                      [style.transitionDelay]="c.delay + 'ms'">
                      {{ c.char }}
                    </span>
                  }
                </div>
              }
            </h1>

            <!-- Subheading -->
            <p 
              class="text-base md:text-lg text-slate-200 mb-6 font-medium transition-opacity ease-out max-w-xl"
              [style.opacity]="subheadingVisible ? 1 : 0"
              [style.transitionDuration]="'1000ms'">
              Discover verified PGs, hostels & independent flats near top universities.
            </p>

            <!-- Buttons Row -->
            <div 
              class="flex flex-wrap items-center gap-4 transition-opacity ease-out"
              [style.opacity]="buttonsVisible ? 1 : 0"
              [style.transitionDuration]="'1000ms'">
              
              <a routerLink="/explore" class="bg-rose-500 text-white px-8 py-3.5 rounded-xl font-bold hover:bg-rose-600 transition-colors shadow-lg cursor-pointer">
                Explore Housing →
              </a>
              
              <a routerLink="/student" class="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-3.5 rounded-xl font-bold hover:bg-white hover:text-slate-900 transition-colors cursor-pointer">
                Start a Chat
              </a>
            </div>

          </div>

          <!-- Right Column: EXECUTIVE 3-COLUMN TRUST METRICS BAR (col-span-5) -->
          <div class="lg:col-span-5 mt-8 lg:mt-0 flex items-end justify-start lg:justify-end">
            <div 
              class="w-full max-w-md bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl transition-opacity ease-out shadow-2xl"
              [style.opacity]="tagVisible ? 1 : 0"
              [style.transitionDuration]="'1000ms'">
              
              <div class="grid grid-cols-3 gap-4 text-center divide-x divide-white/20">
                <div class="px-1">
                  <div class="text-xl md:text-2xl font-black text-white tracking-tight">100%</div>
                  <div class="text-[11px] text-slate-200 font-semibold mt-0.5">Verified Landlords</div>
                </div>

                <div class="px-1">
                  <div class="text-xl md:text-2xl font-black text-rose-400 tracking-tight">360°</div>
                  <div class="text-[11px] text-slate-200 font-semibold mt-0.5">Virtual Tours</div>
                </div>

                <div class="px-1">
                  <div class="text-xl md:text-2xl font-black text-emerald-400 tracking-tight">₹0</div>
                  <div class="text-[11px] text-slate-200 font-semibold mt-0.5">Zero Brokerage</div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>

    <!-- UNIFIED MINIMALIST AIRBNB SEARCH CAPSULE SECTION -->
    <div class="bg-slate-50 text-slate-900 py-16 px-4 md:px-12 lg:px-16">
      
      <div class="max-w-7xl mx-auto space-y-12">
        
        <!-- SLEEK UNIFIED AIRBNB SEARCH CAPSULE BAR -->
        <div class="bg-white rounded-2xl md:rounded-full border border-slate-200 shadow-xl p-2.5 md:p-3 max-w-5xl mx-auto">
          <div class="flex flex-col md:flex-row items-center divide-y md:divide-y-0 md:divide-x divide-slate-200">
            
            <!-- Section 1: Where Input -->
            <div class="w-full md:flex-1 px-4 py-2 flex items-center gap-3">
              <svg class="w-5 h-5 text-rose-500 fill-current flex-shrink-0" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              
              <div class="w-full">
                <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Where to stay?</label>
                <input 
                  type="text" 
                  [(ngModel)]="pincode" 
                  (keyup.enter)="searchNearby()"
                  placeholder="Enter city or pincode (e.g. Mohali, 576104)..." 
                  class="w-full bg-transparent text-xs text-slate-900 font-bold placeholder-slate-400 focus:outline-none">
              </div>
            </div>

            <!-- Section 2: Distance Radius Dropdown -->
            <div class="w-full md:w-44 px-4 py-2">
              <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Radius</label>
              <select [(ngModel)]="selectedRadius" class="w-full bg-transparent text-xs text-slate-900 font-bold focus:outline-none cursor-pointer">
                <option [value]="1">Within 1 km</option>
                <option [value]="3">Within 3 km</option>
                <option [value]="5">Within 5 km</option>
                <option [value]="10">Within 10 km</option>
                <option [value]="25">Within 25 km</option>
              </select>
            </div>

            <!-- Section 3: GPS Auto-Detect Button -->
            <div class="w-full md:w-auto px-2 py-2 flex items-center gap-2">
              <button 
                (click)="useGPS()" 
                class="w-full md:w-auto px-4 py-3 rounded-xl md:rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap">
                <svg class="w-4 h-4 fill-emerald-600" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                <span>My Location</span>
              </button>

              <!-- Section 4: Search CTA Button -->
              <button 
                (click)="searchNearby()" 
                class="w-full md:w-auto bg-slate-900 hover:bg-rose-500 text-white px-7 py-3 rounded-xl md:rounded-full text-xs font-bold transition-all shadow-md cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap">
                <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                </svg>
                <span>Search</span>
              </button>
            </div>

          </div>
        </div>

        <!-- Featured Residencies Bento Grid -->
        <div class="space-y-6">
          <div class="flex items-center justify-between border-b border-slate-200 pb-3">
            <div>
              <span class="text-xs font-bold text-rose-500 uppercase tracking-wider">VERIFIED CAMPUS HOUSING</span>
              <h3 class="text-xl md:text-2xl font-extrabold text-slate-900 mt-0.5">Featured Student Residencies</h3>
            </div>
            <a routerLink="/explore" class="text-xs font-bold text-slate-900 hover:text-rose-500 transition-colors cursor-pointer">View All Rooms →</a>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            @for (prop of propertyService.properties().slice(0, 3); track prop.id) {
              <div 
                (click)="goToDetail(prop.id)" 
                class="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group flex flex-col justify-between cursor-pointer">
                
                <div class="relative h-52 overflow-hidden bg-slate-100">
                  <img [src]="prop.media?.[0]?.url || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800'" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                  
                  <div class="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md text-white text-xs font-medium shadow-md flex items-center gap-1.5 pointer-events-none">
                    <svg class="w-3.5 h-3.5 fill-rose-500" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                    <span>{{ prop.distance_to_university_km }} km to campus</span>
                  </div>

                  <div class="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-white/90 text-[10px] font-bold text-emerald-700 border border-slate-200 pointer-events-none">
                    ✓ Verified Landlord
                  </div>
                </div>

                <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div class="flex items-center justify-between text-xs text-slate-500 mb-1.5">
                      <span class="px-2.5 py-0.5 rounded bg-slate-100 text-slate-800 font-bold text-[11px] border border-slate-200">{{ prop.property_type }} • {{ prop.gender_policy }}</span>
                      <span class="text-slate-900 font-bold">★ {{ prop.rating_avg }} ({{ prop.reviews_count }})</span>
                    </div>

                    <h4 class="font-bold text-base text-slate-900 group-hover:text-rose-500 transition-colors line-clamp-1">
                      {{ prop.title }}
                    </h4>

                    <p class="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                      {{ prop.description }}
                    </p>
                  </div>

                  <div class="pt-3 border-t border-slate-200 flex items-center justify-between">
                    <div>
                      <span class="text-[10px] text-slate-400 block font-medium">Monthly Rent</span>
                      <span class="text-lg font-extrabold text-slate-900">₹{{ prop.rent_per_month | number }}</span>
                      <span class="text-xs text-slate-500">/mo</span>
                    </div>

                    <span class="btn-airbnb-outline text-xs py-1.5 px-4 cursor-pointer">
                      View Details →
                    </span>
                  </div>

                </div>

              </div>
            }
          </div>
        </div>

      </div>

    </div>
  `
})
export class LandingComponent implements OnInit {
  propertyService = inject(PropertyService);
  router = inject(Router);

  pincode = '';
  selectedRadius = 5;

  animated = false;
  subheadingVisible = false;
  buttonsVisible = false;
  tagVisible = false;

  animatedLines: CharData[][] = [];

  ngOnInit() {
    const rawLines = [
      "Shaping tomorrow",
      "with vision and action."
    ];

    const charDelay = 30;
    const initialDelay = 200;

    this.animatedLines = rawLines.map((lineText, lineIdx) => {
      let cumulativeLength = 0;
      for (let i = 0; i < lineIdx; i++) {
        cumulativeLength += rawLines[i].length;
      }

      return lineText.split('').map((char, charIdx) => {
        const globalCharIndex = cumulativeLength + charIdx;
        const delay = initialDelay + (globalCharIndex * charDelay);
        return {
          char: char === ' ' ? '\u00A0' : char,
          delay
        };
      });
    });

    setTimeout(() => { this.animated = true; }, 50);
    setTimeout(() => { this.subheadingVisible = true; }, 800);
    setTimeout(() => { this.buttonsVisible = true; }, 1200);
    setTimeout(() => { this.tagVisible = true; }, 1400);
  }

  searchNearby() {
    this.router.navigate(['/explore'], { queryParams: { q: this.pincode } });
  }

  useGPS() {
    this.router.navigate(['/explore'], { queryParams: { gps: true } });
  }

  goToDetail(id: number) {
    this.router.navigate(['/properties', id]);
  }
}
