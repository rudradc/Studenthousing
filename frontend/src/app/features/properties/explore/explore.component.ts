import { Component, inject, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PropertyService } from '../../../core/services/property.service';
import { Property } from '../../../core/models/staynest.models';

// Haversine distance calculator
function calculateDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  if (!lat1 || !lon1 || !lat2 || !lon2) return 1.2;
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

// Known Location Coordinates Map
const LOCATION_MAP: Record<string, { lat: number; lon: number; name: string }> = {
  'mohali': { lat: 30.7046, lon: 76.7179, name: 'Mohali, Punjab' },
  'chandigarh': { lat: 30.7046, lon: 76.7179, name: 'Mohali / Chandigarh' },
  '160071': { lat: 30.7046, lon: 76.7179, name: 'Mohali (160071)' },
  'manipal': { lat: 13.3525, lon: 74.7928, name: 'Manipal, Karnataka' },
  '576104': { lat: 13.3525, lon: 74.7928, name: 'Manipal (576104)' },
  'delhi': { lat: 28.6904, lon: 77.2066, name: 'North Campus, Delhi' },
  '110007': { lat: 28.6904, lon: 77.2066, name: 'North Campus, Delhi (110007)' },
  'mumbai': { lat: 19.1334, lon: 72.9133, name: 'Powai, Mumbai' },
  '400076': { lat: 19.1334, lon: 72.9133, name: 'Powai, Mumbai (400076)' },
  'bangalore': { lat: 13.0183, lon: 77.5684, name: 'Mathikere, Bangalore' },
  '560012': { lat: 13.0183, lon: 77.5684, name: 'Bangalore (560012)' }
};

interface Room360View {
  id: string;
  name: string;
  image: string;
  hotspots: { title: string; desc: string; top: string; left: string }[];
}

@Component({
  selector: 'app-explore',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <!-- AUTHENTIC LAYERED SURFACE HOUSING EXPLORE PAGE -->
    <div class="min-h-screen layered-surface text-slate-900 pt-28 pb-20 px-4 md:px-12 lg:px-16 max-w-7xl mx-auto space-y-10">
      
      <!-- Page Header & Hero Title -->
      <div class="space-y-2">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold shadow-xs">
          <span class="w-2 h-2 rounded-full bg-indigo-600 animate-pulse"></span>
          <span>CAMPUS-CENTRIC HOUSING RADAR</span>
        </div>
        <h1 class="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
          Student Places & Residences
        </h1>
        <p class="text-xs md:text-sm text-slate-500 max-w-2xl leading-relaxed">
          Find verified PGs, hostels, and private flats near your university campus with 360° virtual tours & digital agreements.
        </p>
      </div>

      <!-- ELEVATED CARD SEARCH BAR -->
      <div class="bg-white rounded-2xl border border-slate-200/90 shadow-xl shadow-slate-200/40 p-4 md:p-5 space-y-4">
        <div class="flex flex-col md:flex-row items-center gap-4">
          
          <!-- City / Pincode Input with Icon -->
          <div class="flex-1 w-full flex items-center gap-3 px-3 py-1.5 bg-slate-50/80 rounded-xl border border-slate-200/60 focus-within:border-indigo-500 focus-within:bg-white transition-all">
            <svg class="w-5 h-5 text-indigo-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            
            <div class="w-full">
              <label class="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Where to?</label>
              <input 
                type="text" 
                [(ngModel)]="searchQuery" 
                (keyup.enter)="onSearchQueryChange()"
                placeholder="Search city, area or pincode (e.g. Mohali, Manipal, Delhi)..." 
                class="w-full bg-transparent text-xs text-slate-900 placeholder-slate-400 focus:outline-none font-semibold">
            </div>
          </div>

          <!-- Category Quick Filter Dropdown -->
          <div class="w-full md:w-56 px-3 py-1.5 bg-slate-50/80 rounded-xl border border-slate-200/60 focus-within:border-indigo-500 focus-within:bg-white transition-all flex items-center gap-3">
            <svg class="w-5 h-5 text-indigo-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>

            <div class="w-full">
              <label class="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Housing Type</label>
              <select 
                [(ngModel)]="selectedType" 
                (change)="isMinimalFlatsOnly = false; applyFilters()"
                class="w-full bg-transparent text-xs text-slate-900 font-semibold focus:outline-none cursor-pointer">
                <option value="">All Categories</option>
                <option value="PG">Verified PGs</option>
                <option value="HOSTEL">Hostels</option>
                <option value="FLAT">Independent Flats</option>
                <option value="SHARED">Shared Rooms</option>
              </select>
            </div>
          </div>

          <!-- Location & Action Controls -->
          <div class="w-full md:w-auto flex items-center gap-2">
            <!-- GPS Button -->
            <button 
              (click)="enableGPSLocation()" 
              [class]="isGpsActive ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/20' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'"
              class="w-full md:w-auto px-4 py-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer">
              <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              <span>{{ isGpsActive ? 'GPS Active' : 'My Location' }}</span>
            </button>

            <!-- Minimal Price Preset Toggle -->
            <button 
              (click)="filterMinimalFlats()" 
              [class]="isMinimalFlatsOnly ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/20' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'"
              class="w-full md:w-auto px-4 py-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer">
              <span>Flats &lt; ₹8k</span>
            </button>

            <!-- Search Action Button -->
            <button 
              (click)="onSearchQueryChange()" 
              class="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl text-xs font-bold transition-all shadow-md shadow-indigo-600/25 whitespace-nowrap cursor-pointer">
              Search
            </button>
          </div>

        </div>

        <!-- Active Location Info Tag & Quick City Shortcut Chips -->
        <div class="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-slate-500">
          <span class="flex items-center gap-2 bg-slate-50 px-3 py-1 rounded-full border border-slate-200/60">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Radar Location: <strong class="text-slate-900 font-semibold">{{ activeLocationName }}</strong></span>
          </span>

          <!-- Interactive Quick City Filter Chips -->
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="text-slate-400 font-bold uppercase text-[10px] tracking-wider mr-1">Quick Cities:</span>
            @for (city of ['mohali', 'manipal', 'delhi', 'bangalore', 'mumbai']; track city) {
              <button 
                (click)="selectCity(city)" 
                [class]="searchQuery.toLowerCase() === city ? 'bg-indigo-600 text-white font-bold shadow-sm scale-[1.02]' : 'bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 border border-transparent'" 
                class="px-3 py-1 rounded-full text-[11px] capitalize transition-all cursor-pointer">
                {{ city }}
              </button>
            }
          </div>
        </div>
      </div>

      <!-- MAIN LAYOUT: FILTERS SIDEBAR + PROPERTY GRID -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <!-- STICKY SIDEBAR FILTERS (col-span-3) -->
        <aside class="lg:col-span-3">
          <div class="sticky top-24 bg-white p-5 rounded-2xl border border-slate-200/90 shadow-md space-y-6">
            
            <div class="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 class="font-extrabold text-slate-900 text-sm tracking-tight">Refine Filters</h3>
              <button (click)="resetFilters()" class="text-xs font-semibold text-indigo-600 hover:text-indigo-700 cursor-pointer transition-colors">Reset All</button>
            </div>

            <!-- Category Filter Block -->
            <div class="space-y-2">
              <label class="block text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Category</label>
              <div class="grid grid-cols-2 gap-2">
                @for (type of ['PG', 'HOSTEL', 'FLAT', 'SHARED']; track type) {
                  <button 
                    (click)="selectedType = (selectedType === type ? '' : type); isMinimalFlatsOnly = false; applyFilters()"
                    [class]="selectedType === type ? 'bg-indigo-600 text-white font-bold border-indigo-600 shadow-sm' : 'bg-slate-50 text-slate-700 border-slate-200/80 hover:border-indigo-200 hover:bg-indigo-50/50'"
                    class="py-2 px-2 rounded-xl text-xs border transition-all flex items-center justify-center gap-1 cursor-pointer">
                    <span>{{ type }}</span>
                  </button>
                }
              </div>
            </div>

            <!-- Distance Radius Filter Chips Block -->
            <div class="space-y-2 pt-4 border-t border-slate-100">
              <label class="block text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Max Radius</label>
              <div class="grid grid-cols-3 gap-1.5">
                @for (r of [1, 3, 5, 10, 25]; track r) {
                  <button 
                    (click)="maxDistance = r; applyFilters()"
                    [class]="maxDistance === r ? 'bg-indigo-600 text-white font-bold shadow-sm' : 'bg-slate-50 text-slate-600 border border-slate-200/80 hover:border-indigo-200 hover:bg-indigo-50/50'"
                    class="py-1.5 text-[11px] rounded-lg transition-all cursor-pointer">
                    {{ r }} km
                  </button>
                }
              </div>
            </div>

            <!-- Max Rent Slider Block -->
            <div class="space-y-2 pt-4 border-t border-slate-100">
              <div class="flex justify-between text-xs">
                <span class="text-slate-500 font-semibold">Max Rent:</span>
                <span class="text-indigo-600 font-extrabold font-mono text-sm">₹{{ maxRent | number }}</span>
              </div>
              <input 
                type="range" 
                min="4000" 
                max="35000" 
                step="500" 
                [(ngModel)]="maxRent" 
                (change)="applyFilters()"
                class="w-full accent-indigo-600 cursor-pointer">
            </div>

            <!-- Gender Policy Block -->
            <div class="space-y-2 pt-4 border-t border-slate-100">
              <label class="block text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Gender Policy</label>
              <div class="flex gap-2">
                @for (gender of [{id: 'ANY', label: 'Any'}, {id: 'BOYS', label: 'Boys'}, {id: 'GIRLS', label: 'Girls'}]; track gender.id) {
                  <button 
                    (click)="selectedGender = gender.id; applyFilters()"
                    [class]="selectedGender === gender.id ? 'bg-indigo-600 text-white font-bold shadow-sm' : 'bg-slate-50 text-slate-600 border border-slate-200/80 hover:border-indigo-200 hover:bg-indigo-50/50'"
                    class="flex-1 py-1.5 text-xs rounded-lg transition-all cursor-pointer">
                    {{ gender.label }}
                  </button>
                }
              </div>
            </div>

            <!-- Amenities Toggles Block -->
            <div class="space-y-2.5 pt-4 border-t border-slate-100 text-xs text-slate-700">
              <label class="block text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1">Amenities</label>
              <label class="flex items-center gap-2.5 cursor-pointer p-1.5 rounded-lg hover:bg-slate-50 transition-colors">
                <input type="checkbox" [(ngModel)]="filterWifi" (change)="applyFilters()" class="accent-indigo-600 w-4 h-4 rounded cursor-pointer">
                <span class="font-medium text-slate-800">WiFi Included</span>
              </label>
              <label class="flex items-center gap-2.5 cursor-pointer p-1.5 rounded-lg hover:bg-slate-50 transition-colors">
                <input type="checkbox" [(ngModel)]="filterAC" (change)="applyFilters()" class="accent-indigo-600 w-4 h-4 rounded cursor-pointer">
                <span class="font-medium text-slate-800">Air Conditioning</span>
              </label>
              <label class="flex items-center gap-2.5 cursor-pointer p-1.5 rounded-lg hover:bg-slate-50 transition-colors">
                <input type="checkbox" [(ngModel)]="filterFood" (change)="applyFilters()" class="accent-indigo-600 w-4 h-4 rounded cursor-pointer">
                <span class="font-medium text-slate-800">Daily Meals (Food)</span>
              </label>
            </div>

          </div>
        </aside>

        <!-- PROPERTY LISTING GRID (col-span-9) -->
        <main class="lg:col-span-9">
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            @for (prop of filteredProperties(); track prop.id) {
              <!-- PROPERTY CARD WITH HOVER ELEVATION & DISTINCT BADGE HIERARCHY -->
              <div 
                (click)="goToDetail(prop.id)" 
                class="haven-card overflow-hidden group flex flex-col cursor-pointer transition-all duration-300 border border-slate-200/90 rounded-2xl bg-white">
                
                <!-- UNIFORM 4:3 ASPECT RATIO IMAGE CONTAINER -->
                <div class="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <img [src]="prop.media?.[0]?.url || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800'" [alt]="prop.title" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                  
                  <!-- DISTANCE BADGE (Neutral Dark Pill) -->
                  <div class="absolute top-3 left-3 badge-distance shadow-md flex items-center gap-1.5 pointer-events-none">
                    <svg class="w-3.5 h-3.5 fill-indigo-400" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                    <span>{{ getCalculatedDistance(prop) }} km to campus</span>
                  </div>

                  <!-- 360° TOUR BADGE (Accent Outline Pill) -->
                  <button 
                    (click)="$event.stopPropagation(); open360TourModal(prop)"
                    class="absolute top-3 right-14 badge-tour shadow-md flex items-center gap-1.5 cursor-pointer">
                    <span class="text-xs">🔄</span>
                    <span>360° Tour</span>
                  </button>

                  <!-- Minimal Price Flat Badge -->
                  @if (prop.property_type === 'FLAT' && prop.rent_per_month <= 8000) {
                    <div class="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 text-[10px] font-extrabold shadow-md pointer-events-none">
                      Minimal Rent
                    </div>
                  }

                  <!-- Save Wishlist Button -->
                  <button 
                    (click)="$event.stopPropagation(); propertyService.toggleFavorite(prop)"
                    [class]="isSaved(prop) ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white/90 text-slate-700 hover:bg-white border-slate-200'"
                    class="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center text-xs transition-colors border shadow-md cursor-pointer">
                    ♥
                  </button>

                  <!-- VERIFIED LANDLORD BADGE (Solid Emerald Green Badge) -->
                  <div class="absolute bottom-3 left-3 badge-verified flex items-center gap-1 shadow-md pointer-events-none">
                    <svg class="w-3.5 h-3.5 fill-current text-white" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                    </svg>
                    <span>Verified Landlord</span>
                  </div>
                </div>

                <!-- CARD CONTENT & TYPOGRAPHY -->
                <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div class="flex items-center justify-between text-xs text-slate-500 mb-2">
                      <span class="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800 font-bold text-[10px] border border-slate-200/80">{{ prop.property_type }} • {{ prop.gender_policy }}</span>
                      <span class="text-slate-900 font-bold flex items-center gap-1">
                        <span class="text-amber-500">★</span> 
                        <span>{{ prop.rating_avg }}</span> 
                        <span class="text-slate-400 font-normal">({{ prop.reviews_count }})</span>
                      </span>
                    </div>

                    <h3 class="font-extrabold text-base text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1 mb-1">
                      {{ prop.title }}
                    </h3>

                    <p class="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {{ prop.description }}
                    </p>
                  </div>

                  <!-- BOTTOM RENT PRICE & ACTION ROW -->
                  <div class="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span class="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Monthly Rent</span>
                      <div class="flex items-baseline gap-1">
                        <span class="text-2xl font-black text-slate-900 tracking-tight">₹{{ prop.rent_per_month | number }}</span>
                        <span class="text-xs text-slate-500 font-normal">/ mo</span>
                      </div>
                    </div>

                    <div class="flex items-center gap-2.5">
                      <!-- Compare Checkbox -->
                      <label (click)="$event.stopPropagation()" class="flex items-center gap-1.5 text-xs text-slate-500 cursor-pointer hover:text-slate-900 transition-colors">
                        <input 
                          type="checkbox" 
                          [checked]="isCompared(prop)" 
                          (change)="propertyService.toggleCompare(prop)"
                          class="accent-indigo-600 rounded cursor-pointer w-3.5 h-3.5">
                        <span class="font-medium">Compare</span>
                      </label>

                      <button (click)="$event.stopPropagation(); goToDetail(prop.id)" class="btn-airbnb-outline text-xs py-1.5 px-3.5 cursor-pointer">
                        View Details →
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            } @empty {
              <!-- CLEAN EMPTY STATE -->
              <div class="col-span-2 p-12 text-center bg-white rounded-2xl border border-slate-200/90 shadow-sm space-y-4">
                <div class="text-4xl">🏛️</div>
                <h3 class="font-extrabold text-slate-900 text-xl">No Student Residencies Found</h3>
                <p class="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">We couldn't find any housing listings matching "{{ searchQuery }}". Try adjusting your search query or select a popular city chip below.</p>
                
                <!-- Quick City Suggestion Chips -->
                <div class="flex flex-wrap justify-center gap-2 pt-2">
                  <button (click)="selectCity('mohali')" class="px-3.5 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-800 font-semibold hover:bg-indigo-600 hover:text-white transition-all cursor-pointer">
                    Mohali (Punjab)
                  </button>
                  <button (click)="selectCity('manipal')" class="px-3.5 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-800 font-semibold hover:bg-indigo-600 hover:text-white transition-all cursor-pointer">
                    Manipal (MAHE)
                  </button>
                  <button (click)="selectCity('delhi')" class="px-3.5 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-800 font-semibold hover:bg-indigo-600 hover:text-white transition-all cursor-pointer">
                    Delhi (DU)
                  </button>
                  <button (click)="filterMinimalFlats()" class="px-3.5 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-xs text-indigo-700 font-bold hover:bg-indigo-600 hover:text-white transition-all cursor-pointer">
                    Minimal Price Flats (Under ₹8k)
                  </button>
                </div>

                <div class="pt-4">
                  <button (click)="resetFilters()" class="btn-airbnb-outline text-xs py-2 px-6 cursor-pointer">Reset All Search Filters</button>
                </div>
              </div>
            }
          </div>

        </main>

      </div>

      <!-- REFINED 360° VIRTUAL PANORAMA MODAL -->
      @if (tourProperty) {
        <div class="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-3 md:p-6 overflow-y-auto">
          <div class="max-w-5xl w-full p-6 md:p-8 rounded-3xl bg-white text-slate-900 border border-slate-200 space-y-6 shadow-2xl relative my-auto">
            
            <!-- Clean Header Layout -->
            <div class="flex items-start justify-between border-b border-slate-100 pb-5">
              <div>
                <div class="flex items-center gap-2">
                  <span class="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-[11px] font-bold font-mono">
                    🔄 360° VIRTUAL SPHERICAL TOUR
                  </span>
                  <span class="text-xs text-emerald-600 font-semibold">● Gyro / Mouse Pan Engine</span>
                </div>
                <h2 class="font-extrabold text-slate-900 text-2xl mt-1.5">{{ tourProperty.title }}</h2>
                <p class="text-xs text-slate-500 mt-0.5">{{ tourProperty.address }}</p>
              </div>

              <button (click)="close360TourModal()" class="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors text-slate-900 font-bold text-lg flex items-center justify-center cursor-pointer">
                ✕
              </button>
            </div>

            <!-- Room Perspective Selector Tabs -->
            <div class="flex items-center gap-2 overflow-x-auto pb-1">
              @for (room of room360Views; track room.id) {
                <button 
                  (click)="activeRoomIndex = $index"
                  [class]="activeRoomIndex === $index ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/20' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'"
                  class="px-4 py-2 rounded-xl text-xs transition-all flex-shrink-0 border border-transparent flex items-center gap-1.5 cursor-pointer">
                  <span>{{ room.name }}</span>
                </button>
              }
            </div>

            <!-- 360 CONTINUOUS ROTATABLE CANVAS VIEWPORT -->
            <div 
              class="relative h-[440px] rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing border border-slate-300 shadow-inner select-none"
              (mousedown)="startDrag($event)"
              (mousemove)="onDrag($event)"
              (mouseup)="stopDrag()"
              (mouseleave)="stopDrag()"
              (touchstart)="startDragTouch($event)"
              (touchmove)="onDragTouch($event)"
              (touchend)="stopDrag()">

              <!-- Seamless Continuous Panorama Background Layer -->
              <div 
                class="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-75"
                [style.backgroundImage]="'url(' + currentRoomView.image + ')'"
                [style.backgroundPosition]="rotationAngle + '% 50%'"
                [style.transform]="'scale(' + zoomScale + ')'">
              </div>

              <!-- Top Status Bar overlay -->
              <div class="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-10">
                <div class="px-3.5 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md text-white text-xs font-mono font-bold flex items-center gap-2 shadow-md">
                  <span [class]="autoRotate ? 'w-2 h-2 rounded-full bg-emerald-400 animate-ping' : 'w-2 h-2 rounded-full bg-gray-400'"></span>
                  <span>{{ autoRotate ? 'Auto Orbiting 360° (' + Math.round(rotationAngle) + '°)' : 'Interactive Drag Mode (' + Math.round(rotationAngle) + '°)' }}</span>
                </div>

                <div class="px-3 py-1 rounded-full bg-slate-900/90 backdrop-blur-md text-white text-[11px] font-mono shadow-md">
                  Drag Mouse / Touch to Rotate 360°
                </div>
              </div>

              <!-- Interactive Hotspot Pins on 360 Room View -->
              @for (spot of currentRoomView.hotspots; track spot.title) {
                <div 
                  class="absolute z-20 group cursor-pointer"
                  [style.top]="spot.top"
                  [style.left]="getHotspotLeft(spot.left, rotationAngle)">
                  
                  <div class="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm font-bold shadow-xl animate-pulse border-2 border-white">
                    📍
                  </div>

                  <!-- Tooltip -->
                  <div class="absolute bottom-10 left-1/2 -translate-x-1/2 w-48 p-2.5 rounded-xl bg-slate-900 text-white text-[11px] border border-slate-700 backdrop-blur-md shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-center">
                    <div class="font-bold text-indigo-300">{{ spot.title }}</div>
                    <div class="text-[10px] text-gray-300 mt-0.5">{{ spot.desc }}</div>
                  </div>
                </div>
              }

              <!-- Bottom Control Toolbar overlay -->
              <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10 pointer-events-auto">
                
                <!-- Rotation Arrows -->
                <div class="flex items-center gap-2">
                  <button (click)="rotateLeft()" class="px-4 py-2 rounded-xl bg-slate-900/90 text-white border border-slate-700 hover:bg-white hover:text-slate-900 text-xs font-bold backdrop-blur-md transition-all shadow-md cursor-pointer">
                    ↺ Rotate Left
                  </button>
                  <button (click)="rotateRight()" class="px-4 py-2 rounded-xl bg-slate-900/90 text-white border border-slate-700 hover:bg-white hover:text-slate-900 text-xs font-bold backdrop-blur-md transition-all shadow-md cursor-pointer">
                    ↻ Rotate Right
                  </button>
                </div>

                <!-- Auto Rotate & Zoom Controls -->
                <div class="flex items-center gap-2">
                  <button 
                    (click)="autoRotate = !autoRotate" 
                    [class]="autoRotate ? 'bg-indigo-600 text-white font-bold' : 'bg-white text-slate-900 border border-slate-300'"
                    class="px-3.5 py-2 rounded-xl text-xs backdrop-blur-md transition-all shadow-md cursor-pointer">
                    {{ autoRotate ? 'Pause Orbit' : '▶ Auto-Rotate' }}
                  </button>

                  <button (click)="zoomIn()" class="w-9 h-9 rounded-xl bg-slate-900/90 text-white hover:bg-white hover:text-slate-900 text-xs font-bold flex items-center justify-center backdrop-blur-md shadow-md cursor-pointer">
                    +
                  </button>
                  <button (click)="zoomOut()" class="w-9 h-9 rounded-xl bg-slate-900/90 text-white hover:bg-white hover:text-slate-900 text-xs font-bold flex items-center justify-center backdrop-blur-md shadow-md cursor-pointer">
                    -
                  </button>
                </div>

              </div>

            </div>

            <!-- Footer Action Bar -->
            <div class="flex items-center justify-between border-t border-slate-100 pt-4">
              <div>
                <span class="text-xs text-slate-500 block font-medium">Monthly Rent</span>
                <span class="text-2xl font-black text-slate-900">₹{{ tourProperty.rent_per_month | number }}</span>
                <span class="text-xs text-slate-500 ml-2 font-mono">Security Deposit: ₹{{ tourProperty.security_deposit | number }}</span>
              </div>

              <div class="flex items-center gap-3">
                <button (click)="close360TourModal()" class="btn-airbnb-outline text-xs py-2.5 px-5 cursor-pointer">
                  Exit Tour
                </button>
                <a [routerLink]="['/properties', tourProperty.id]" (click)="close360TourModal()" class="btn-brand text-xs py-2.5 px-6 shadow-md cursor-pointer">
                  Book This Residence Now →
                </a>
              </div>
            </div>

          </div>
        </div>
      }

    </div>
  `
})
export class ExploreComponent implements OnInit, OnDestroy {
  propertyService = inject(PropertyService);
  route = inject(ActivatedRoute);
  router = inject(Router);

  searchQuery = '';
  pincodeInput = '';
  selectedType = '';
  selectedGender = 'ANY';
  maxRent = 35000;
  maxDistance = 25.0;
  filterWifi = false;
  filterAC = false;
  filterFood = false;

  isMinimalFlatsOnly = false;
  tourProperty: Property | null = null;

  // 360 Engine Variables
  Math = Math;
  rotationAngle = 0;
  zoomScale = 1.15;
  autoRotate = true;
  isDragging = false;
  startX = 0;
  autoRotateTimer: any = null;
  activeRoomIndex = 0;

  room360Views: Room360View[] = [
    {
      id: 'bed',
      name: '🛏️ Main Bedroom 360°',
      image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=1600&auto=format&fit=crop',
      hotspots: [
        { title: 'Ergonomic Desk', desc: '300Mbps Fiber Ethernet Socket + LED Lamp', top: '45%', left: '25%' },
        { title: 'Inverter AC', desc: '5-Star Energy Saver Climate Control', top: '20%', left: '70%' }
      ]
    },
    {
      id: 'kitchen',
      name: '🍳 Modular Kitchen 360°',
      image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1600&auto=format&fit=crop',
      hotspots: [
        { title: 'Induction & Microwave', desc: 'Free clean water purifier & fridge', top: '50%', left: '40%' }
      ]
    },
    {
      id: 'lounge',
      name: '🛋️ Study Lounge 360°',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&auto=format&fit=crop',
      hotspots: [
        { title: 'Group Study Table', desc: 'Acoustic quiet zone for exam prep', top: '55%', left: '60%' }
      ]
    }
  ];

  get currentRoomView(): Room360View {
    return this.room360Views[this.activeRoomIndex] || this.room360Views[0];
  }

  userLat: number | null = null;
  userLon: number | null = null;
  isGpsActive = false;
  activeLocationName = 'Manipal Campus (576104)';

  filteredProperties = signal<Property[]>([]);

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['max_rent']) this.maxRent = +params['max_rent'];
      if (params['category']) this.selectedType = params['category'];
      if (params['q']) {
        this.searchQuery = params['q'];
        this.autoCenterLocation(params['q']);
      }
      this.fetch();
    });

    this.autoRotateTimer = setInterval(() => {
      if (this.tourProperty && this.autoRotate && !this.isDragging) {
        this.rotationAngle = (this.rotationAngle + 0.3) % 100;
      }
    }, 40);
  }

  ngOnDestroy() {
    if (this.autoRotateTimer) clearInterval(this.autoRotateTimer);
  }

  fetch() {
    this.propertyService.getProperties().subscribe(props => {
      this.filteredProperties.set(props);
      this.applyFilters();
    });
  }

  selectCity(cityKey: string) {
    this.searchQuery = cityKey;
    this.selectedType = ''; // Show all categories (PGs, Hostels, Flats)
    this.isMinimalFlatsOnly = false;
    this.maxDistance = 25.0; // Show all properties within city radius
    this.autoCenterLocation(cityKey);
    this.applyFilters();
  }

  onSearchQueryChange() {
    if (this.searchQuery.trim()) {
      this.selectedType = '';
      this.isMinimalFlatsOnly = false;
      this.maxDistance = 25.0;
      this.autoCenterLocation(this.searchQuery.trim());
    }
    this.applyFilters();
  }

  autoCenterLocation(query: string) {
    const key = query.toLowerCase().trim();
    const mapped = LOCATION_MAP[key] || Object.entries(LOCATION_MAP).find(([k]) => key.includes(k))?.[1];

    if (mapped) {
      this.userLat = mapped.lat;
      this.userLon = mapped.lon;
      this.isGpsActive = false;
      this.activeLocationName = mapped.name;
    }
  }

  goToDetail(id: number) {
    this.router.navigate(['/properties', id]);
  }

  open360TourModal(prop: Property) {
    this.tourProperty = prop;
    this.rotationAngle = 10;
    this.zoomScale = 1.15;
    this.autoRotate = true;
    this.activeRoomIndex = 0;
  }

  close360TourModal() {
    this.tourProperty = null;
  }

  rotateLeft() {
    this.rotationAngle = (this.rotationAngle - 8 + 100) % 100;
  }

  rotateRight() {
    this.rotationAngle = (this.rotationAngle + 8) % 100;
  }

  zoomIn() {
    this.zoomScale = Math.min(1.6, this.zoomScale + 0.1);
  }

  zoomOut() {
    this.zoomScale = Math.max(1.0, this.zoomScale - 0.1);
  }

  startDrag(e: MouseEvent) {
    this.isDragging = true;
    this.startX = e.clientX;
  }

  onDrag(e: MouseEvent) {
    if (!this.isDragging) return;
    const deltaX = e.clientX - this.startX;
    this.rotationAngle = (this.rotationAngle - deltaX * 0.15 + 100) % 100;
    this.startX = e.clientX;
  }

  startDragTouch(e: TouchEvent) {
    if (e.touches.length) {
      this.isDragging = true;
      this.startX = e.touches[0].clientX;
    }
  }

  onDragTouch(e: TouchEvent) {
    if (!this.isDragging || !e.touches.length) return;
    const deltaX = e.touches[0].clientX - this.startX;
    this.rotationAngle = (this.rotationAngle - deltaX * 0.15 + 100) % 100;
    this.startX = e.touches[0].clientX;
  }

  stopDrag() {
    this.isDragging = false;
  }

  getHotspotLeft(baseLeft: string, angle: number): string {
    const numeric = parseFloat(baseLeft);
    const shifted = (numeric + angle) % 100;
    return `${shifted}%`;
  }

  filterMinimalFlats() {
    this.isMinimalFlatsOnly = !this.isMinimalFlatsOnly;
    if (this.isMinimalFlatsOnly) {
      this.selectedType = 'FLAT';
      this.maxRent = 8000;
    } else {
      this.selectedType = '';
      this.maxRent = 35000;
    }
    this.applyFilters();
  }

  enableGPSLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          this.userLat = pos.coords.latitude;
          this.userLon = pos.coords.longitude;
          this.isGpsActive = true;
          this.activeLocationName = `GPS Location (${this.userLat.toFixed(2)}, ${this.userLon.toFixed(2)})`;
          this.applyFilters();
        },
        () => {
          alert('Could not access GPS location. Defaulting to Pincode 576104 (Manipal).');
          this.pincodeInput = '576104';
          this.searchByPincode();
        }
      );
    } else {
      alert('Geolocation is not supported by your browser.');
    }
  }

  searchByPincode() {
    if (!this.pincodeInput.trim()) return;
    const pin = this.pincodeInput.trim();
    const mapped = LOCATION_MAP[pin];

    if (mapped) {
      this.userLat = mapped.lat;
      this.userLon = mapped.lon;
      this.isGpsActive = false;
      this.activeLocationName = `${mapped.name} (Pincode ${pin})`;
    } else {
      this.userLat = 13.3525;
      this.userLon = 74.7928;
      this.isGpsActive = false;
      this.activeLocationName = `Pincode ${pin} Area`;
    }
    this.applyFilters();
  }

  getCalculatedDistance(prop: Property): number {
    if (this.userLat !== null && this.userLon !== null && prop.latitude && prop.longitude) {
      return calculateDistanceKm(this.userLat, this.userLon, prop.latitude, prop.longitude);
    }
    return prop.distance_to_university_km;
  }

  applyFilters() {
    let list = this.propertyService.properties();

    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase().trim();
      list = list.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.address.toLowerCase().includes(q) ||
        (p.university_details?.city_name && p.university_details.city_name.toLowerCase().includes(q)) ||
        (p.university_details?.name && p.university_details.name.toLowerCase().includes(q)) ||
        p.property_type.toLowerCase().includes(q)
      );
    }
    if (this.selectedType) {
      list = list.filter(p => p.property_type === this.selectedType);
    }
    if (this.isMinimalFlatsOnly) {
      list = list.filter(p => p.property_type === 'FLAT' && p.rent_per_month <= 8000);
    }
    if (this.selectedGender !== 'ANY') {
      list = list.filter(p => p.gender_policy === this.selectedGender || p.gender_policy === 'ANY');
    }
    if (this.maxRent) {
      list = list.filter(p => p.rent_per_month <= this.maxRent);
    }
    if (this.maxDistance) {
      list = list.filter(p => this.getCalculatedDistance(p) <= this.maxDistance);
    }
    if (this.filterWifi) {
      list = list.filter(p => p.wifi_available);
    }
    if (this.filterAC) {
      list = list.filter(p => p.ac_available);
    }
    if (this.filterFood) {
      list = list.filter(p => p.food_included);
    }

    this.filteredProperties.set(list);
  }

  resetFilters() {
    this.searchQuery = '';
    this.pincodeInput = '';
    this.selectedType = '';
    this.selectedGender = 'ANY';
    this.maxRent = 35000;
    this.maxDistance = 25.0;
    this.filterWifi = false;
    this.filterAC = false;
    this.filterFood = false;
    this.isMinimalFlatsOnly = false;
    this.userLat = null;
    this.userLon = null;
    this.isGpsActive = false;
    this.activeLocationName = 'All Locations';
    this.applyFilters();
  }

  isSaved(prop: Property): boolean {
    return this.propertyService.savedProperties().some(p => p.id === prop.id);
  }

  isCompared(prop: Property): boolean {
    return this.propertyService.comparedProperties().some(p => p.id === prop.id);
  }
}
