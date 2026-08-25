import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PropertyService } from '../../core/services/property.service';
import { Property } from '../../core/models/staynest.models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="bg-slate-50 text-slate-900 min-h-screen">
      
      <!-- HERO SECTION WITH VIDEO BACKGROUND -->
      <section class="relative min-h-[85vh] flex items-center justify-center pt-24 pb-16 px-4 md:px-12 overflow-hidden">
        
        <!-- Background Video Layer -->
        <video 
          autoplay 
          loop 
          muted 
          playsinline 
          class="absolute inset-0 w-full h-full object-cover z-0 opacity-15 pointer-events-none">
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4" type="video/mp4">
        </video>

        <!-- Subtle gradient backdrop behind video to ensure crisp readability -->
        <div class="absolute inset-0 bg-gradient-to-b from-slate-50/90 via-slate-50/80 to-slate-50 z-0"></div>

        <!-- HERO CONTENT CONTAINER -->
        <div class="relative z-10 max-w-5xl mx-auto text-center space-y-8">
          
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-bold text-rose-500 tracking-wider uppercase">
            <span>🎓</span>
            <span>VERIFIED UNIVERSITY HOUSING MARKETPLACE</span>
          </div>

          <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight max-w-4xl mx-auto">
            Find Your Ideal Student PG, Hostel & Independent Flat
          </h1>

          <p class="text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Verified university housing near MAHE Manipal, CU Mohali, DU North Campus, IISc Bangalore & IIT Bombay with 360° virtual tours, instant landlord chat, and zero brokerage.
          </p>

          <!-- COMPACT HIGH-CONTRAST LOCATION SEARCH CARD -->
          <div class="bg-white rounded-3xl border border-slate-200 shadow-xl p-4 md:p-6 max-w-3xl mx-auto space-y-4 text-left">
            
            <div class="flex flex-col md:flex-row items-center gap-3">
              
              <!-- Pincode / Area Search Input -->
              <div class="flex-1 w-full bg-slate-50 border border-slate-300 rounded-2xl px-4 py-3 flex items-center gap-3 focus-within:ring-2 focus-within:ring-slate-900 focus-within:bg-white transition-all">
                <span class="text-slate-400 text-base">📍</span>
                <div class="w-full">
                  <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Search Campus Location</label>
                  <input 
                    type="text" 
                    [(ngModel)]="searchLocation" 
                    (keyup.enter)="searchProperties()"
                    placeholder="Enter city or pincode (e.g. Mohali, 576104, Delhi)..." 
                    class="w-full bg-transparent text-xs text-slate-900 font-bold placeholder-slate-400 focus:outline-none">
                </div>
              </div>

              <!-- Distance Radius Dropdown -->
              <div class="w-full md:w-44 bg-slate-50 border border-slate-300 rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-slate-900 focus-within:bg-white transition-all">
                <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Max Radius</label>
                <select [(ngModel)]="selectedRadius" class="w-full bg-transparent text-xs text-slate-900 font-bold focus:outline-none cursor-pointer">
                  <option [value]="1">Within 1 km</option>
                  <option [value]="3">Within 3 km</option>
                  <option [value]="5">Within 5 km</option>
                  <option [value]="10">Within 10 km</option>
                  <option [value]="25">Within 25 km</option>
                </select>
              </div>

              <!-- Search Button -->
              <button 
                (click)="searchProperties()" 
                class="w-full md:w-auto bg-slate-900 text-white font-bold px-7 py-4 rounded-2xl text-xs hover:bg-slate-800 transition-colors shadow-md whitespace-nowrap cursor-pointer">
                Search Housing →
              </button>

            </div>

            <!-- GPS Live Detect Button & Quick Cities -->
            <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
              <button 
                (click)="useLiveGPS()" 
                class="text-emerald-700 font-bold hover:text-emerald-800 flex items-center gap-1.5 cursor-pointer">
                <span>🎯</span>
                <span>Use My Live GPS Location</span>
              </button>

              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-slate-400 font-medium">Popular:</span>
                <button (click)="searchCity('Mohali')" class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 font-semibold hover:bg-slate-900 hover:text-white transition-colors cursor-pointer">Mohali</button>
                <button (click)="searchCity('Manipal')" class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 font-semibold hover:bg-slate-900 hover:text-white transition-colors cursor-pointer">Manipal</button>
                <button (click)="searchCity('Delhi')" class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 font-semibold hover:bg-slate-900 hover:text-white transition-colors cursor-pointer">Delhi</button>
                <button (click)="searchCity('Bangalore')" class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 font-semibold hover:bg-slate-900 hover:text-white transition-colors cursor-pointer">Bangalore</button>
              </div>
            </div>

          </div>

        </div>

      </section>

      <!-- FEATURED HOUSING RESIDENCIES SECTION -->
      <section class="max-w-7xl mx-auto px-4 md:px-12 py-16 space-y-8">
        
        <div class="flex items-end justify-between border-b border-slate-200 pb-4">
          <div>
            <span class="text-xs font-bold text-rose-500 uppercase tracking-wider">VERIFIED LISTINGS</span>
            <h2 class="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 mt-1">Featured Student Residencies</h2>
          </div>

          <a routerLink="/explore" class="text-xs font-bold text-slate-900 hover:text-rose-500 transition-colors flex items-center gap-1 cursor-pointer">
            <span>View All Properties</span>
            <span>→</span>
          </a>
        </div>

        <!-- PROPERTY BENTO GRID -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          @for (prop of featuredProperties; track prop.id) {
            <div 
              (click)="goToDetail(prop.id)" 
              class="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer flex flex-col justify-between">
              
              <div class="relative h-56 overflow-hidden bg-slate-100">
                <img [src]="prop.media?.[0]?.url" [alt]="prop.title" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                
                <div class="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/90 text-white text-xs font-semibold shadow-md">
                  📍 {{ prop.distance_to_university_km }} km away
                </div>

                <div class="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-white/90 text-[10px] font-bold text-emerald-700 border border-slate-200">
                  ✓ Verified Landlord
                </div>
              </div>

              <div class="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between text-xs text-slate-500 mb-1.5">
                    <span class="px-2.5 py-0.5 rounded bg-slate-100 text-slate-800 font-bold text-[11px] border border-slate-200">{{ prop.property_type }} • {{ prop.gender_policy }}</span>
                    <span class="text-slate-900 font-bold">★ {{ prop.rating_avg }} ({{ prop.reviews_count }})</span>
                  </div>

                  <h3 class="font-bold text-base text-slate-900 group-hover:text-rose-500 transition-colors line-clamp-1">
                    {{ prop.title }}
                  </h3>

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

                  <span class="btn-airbnb-outline text-xs py-1.5 px-3.5 cursor-pointer">
                    View Details →
                  </span>
                </div>

              </div>

            </div>
          }
        </div>

      </section>

      <!-- WHY CAMPUSHAVEN VALUE PROPOSITION SECTION -->
      <section class="bg-white border-t border-b border-slate-200 py-16 px-4 md:px-12">
        <div class="max-w-7xl mx-auto space-y-12">
          
          <div class="text-center space-y-2 max-w-2xl mx-auto">
            <span class="text-xs font-bold text-rose-500 uppercase tracking-wider">WHY STUDENTS TRUST CAMPUSHAVEN</span>
            <h2 class="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900">Designed for Seamless University Living</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            <div class="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div class="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-lg">🛡️</div>
              <h3 class="font-bold text-slate-900 text-sm">100% Verified Landlords</h3>
              <p class="text-xs text-slate-600 leading-relaxed">Every property undergoes strict owner Aadhaar KYC & physical site inspections to eliminate fraud.</p>
            </div>

            <div class="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div class="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-lg">🔄</div>
              <h3 class="font-bold text-slate-900 text-sm">360° Virtual Panorama</h3>
              <p class="text-xs text-slate-600 leading-relaxed">Inspect rooms remotely with real-time 360° spherical panning before booking or traveling.</p>
            </div>

            <div class="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div class="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-lg">📱</div>
              <h3 class="font-bold text-slate-900 text-sm">Direct Owner QR Payments</h3>
              <p class="text-xs text-slate-600 leading-relaxed">Pay rent and refundable security deposit fees directly to the owner via Google Pay / PhonePe QR code.</p>
            </div>

            <div class="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div class="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-lg">📜</div>
              <h3 class="font-bold text-slate-900 text-sm">Digital Lease Contracts</h3>
              <p class="text-xs text-slate-600 leading-relaxed">Instant digital rental agreement generation with itemized security deposit refund terms.</p>
            </div>

          </div>

        </div>
      </section>

    </div>
  `
})
export class HomeComponent implements OnInit {
  propertyService = inject(PropertyService);
  router = inject(Router);

  searchLocation = '';
  selectedRadius = 5;
  featuredProperties: Property[] = [];

  ngOnInit() {
    this.propertyService.getProperties().subscribe(props => {
      this.featuredProperties = props.slice(0, 3);
    });
  }

  searchProperties() {
    this.router.navigate(['/explore'], { 
      queryParams: { 
        q: this.searchLocation,
        radius: this.selectedRadius 
      } 
    });
  }

  searchCity(city: string) {
    this.searchLocation = city;
    this.searchProperties();
  }

  useLiveGPS() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          this.router.navigate(['/explore'], {
            queryParams: {
              lat: pos.coords.latitude,
              lon: pos.coords.longitude
            }
          });
        },
        () => {
          this.searchCity('Manipal');
        }
      );
    }
  }

  goToDetail(id: number) {
    this.router.navigate(['/properties', id]);
  }
}
