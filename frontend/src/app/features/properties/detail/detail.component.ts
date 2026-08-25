import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PropertyService } from '../../../core/services/property.service';
import { BookingService } from '../../../core/services/booking.service';
import { ChatService } from '../../../core/services/chat.service';
import { Property } from '../../../core/models/staynest.models';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    @if (property(); as prop) {
      <!-- Top Padding pt-28 ensures header never overlaps content -->
      <div class="max-w-7xl mx-auto px-4 pt-28 pb-16 space-y-8 bg-slate-50 text-slate-900 min-h-screen">
        
        <!-- Breadcrumb & Top Bar -->
        <div class="flex items-center justify-between text-xs text-slate-500 font-medium">
          <div class="flex items-center gap-2">
            <a routerLink="/explore" class="text-slate-700 hover:text-slate-900 font-semibold">← Back to Explore</a>
            <span>/</span>
            <span class="text-slate-900 font-bold">{{ prop.title }}</span>
          </div>
          
          <div class="flex items-center gap-3">
            <button (click)="propertyService.toggleFavorite(prop)" class="text-slate-700 hover:text-rose-500 font-semibold flex items-center gap-1 cursor-pointer">
              <span>♥</span> <span>Save Wishlist</span>
            </button>
          </div>
        </div>

        <!-- HERO HEADER & MEDIA SECTION -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <!-- Image Gallery / 360 Viewer (col-span-8) -->
          <div class="lg:col-span-8 space-y-4">
            
            <!-- Tab selector for Photo Gallery vs 360 Virtual Tour -->
            <div class="flex items-center gap-2 border-b border-slate-200 pb-2">
              <button 
                (click)="activeTab = 'GALLERY'"
                [class]="activeTab === 'GALLERY' ? 'border-b-2 border-slate-900 text-slate-900 font-extrabold' : 'text-slate-500 hover:text-slate-900 font-medium'"
                class="pb-2 px-3 text-xs font-mono cursor-pointer">
                📷 PHOTO GALLERY ({{ prop.media?.length || 1 }})
              </button>
              <button 
                (click)="activeTab = 'TOUR360'"
                [class]="activeTab === 'TOUR360' ? 'border-b-2 border-slate-900 text-slate-900 font-extrabold' : 'text-slate-500 hover:text-slate-900 font-medium'"
                class="pb-2 px-3 text-xs font-mono flex items-center gap-1 text-slate-900 cursor-pointer">
                <span>🔄 360° VIRTUAL TOUR</span>
              </button>
            </div>

            <!-- Media Container -->
            @if (activeTab === 'GALLERY') {
              <div class="relative h-[380px] md:h-[460px] rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-md">
                <img [src]="selectedImage || prop.media?.[0]?.url || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800'" class="w-full h-full object-cover">
              </div>

              <!-- Thumbnails row -->
              <div class="flex items-center gap-3 overflow-x-auto pb-2">
                @for (m of prop.media; track m.id) {
                  <button 
                    (click)="selectedImage = m.url; activeTab = m.media_type === 'TOUR360' ? 'TOUR360' : 'GALLERY'"
                    class="w-20 h-14 rounded-lg overflow-hidden border border-slate-300 flex-shrink-0 hover:border-slate-900 transition-colors cursor-pointer">
                    <img [src]="m.url" class="w-full h-full object-cover">
                  </button>
                }
              </div>
            } @else {
              <!-- 360 DEGREE INTERACTIVE PANORAMA SIMULATOR -->
              <div class="relative h-[380px] md:h-[460px] rounded-2xl overflow-hidden bg-white border border-slate-300 shadow-md">
                <img [src]="prop.media?.[1]?.url || 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=1200'" class="w-full h-full object-cover transform scale-110 transition-transform duration-700" [style.transform]="'scale(1.1) translateX(' + panoramaOffset + 'px)'">
                
                <!-- Overlay Controls -->
                <div class="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-slate-900/30 flex flex-col justify-between p-6">
                  
                  <div class="flex items-center justify-between">
                    <span class="px-3 py-1 rounded-full bg-slate-900/90 text-white text-xs font-mono font-bold flex items-center gap-1.5 shadow-md">
                      <span>🔄 360° Interactive Panorama</span>
                    </span>
                    <span class="text-xs text-white bg-slate-900/90 px-3 py-1 rounded-full font-mono shadow-md">Use Drag or Arrows to Look Around</span>
                  </div>

                  <!-- Hotspot Info Callout -->
                  <div class="self-center p-3 rounded-xl bg-slate-900/90 border border-slate-700 text-xs text-amber-300 backdrop-blur-md flex items-center gap-2 shadow-2xl">
                    <span>💡 Room Hotspot:</span>
                    <span class="text-white font-medium">Ergonomic Study Desk + 300Mbps Fiber Ethernet Socket</span>
                  </div>

                  <!-- Pan Control Buttons -->
                  <div class="flex items-center justify-center gap-4">
                    <button (click)="panLeft()" class="bg-white text-slate-900 px-4 py-2 rounded-xl text-xs font-bold hover:bg-slate-200 transition-colors shadow-md cursor-pointer">← Pan Left</button>
                    <button (click)="panRight()" class="bg-white text-slate-900 px-4 py-2 rounded-xl text-xs font-bold hover:bg-slate-200 transition-colors shadow-md cursor-pointer">Pan Right →</button>
                  </div>

                </div>
              </div>
            }

          </div>

          <!-- PRICE & QUICK ACTION CARD (col-span-4) -->
          <div class="lg:col-span-4">
            <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-md space-y-6 sticky top-24">
              
              <div>
                <div class="flex items-center justify-between">
                  <span class="px-2.5 py-0.5 rounded bg-slate-100 text-slate-800 text-xs font-bold border border-slate-200">{{ prop.property_type }}</span>
                  <span class="text-amber-600 font-extrabold text-sm">★ {{ prop.rating_avg }} ({{ prop.reviews_count }} reviews)</span>
                </div>
                <h1 class="text-xl md:text-2xl font-extrabold text-slate-900 mt-3 leading-snug">{{ prop.title }}</h1>
                <p class="text-xs font-medium text-slate-600 mt-1">📍 {{ prop.address }}</p>
              </div>

              <!-- Rent & Security Deposit Box -->
              <div class="p-4 rounded-xl bg-slate-900 text-white shadow-md space-y-2">
                <div class="flex justify-between items-center text-xs">
                  <span class="text-slate-300">Monthly Rent:</span>
                  <span class="text-xl font-extrabold text-white">₹{{ prop.rent_per_month | number }}</span>
                </div>
                <div class="flex justify-between items-center text-xs border-t border-slate-700 pt-2">
                  <span class="text-amber-300 font-semibold">🛡️ Security Deposit:</span>
                  <span class="text-sm font-bold text-amber-300">₹{{ prop.security_deposit | number }}</span>
                </div>
              </div>

              <!-- Action Buttons -->
              <div class="space-y-3">
                <button (click)="showBookingModal = true" class="w-full bg-slate-900 text-white py-3 rounded-xl font-bold text-xs hover:bg-slate-800 transition-colors shadow-md cursor-pointer">
                  Reserve Property & Deposit
                </button>
                
                <button (click)="showVisitModal = true" class="w-full bg-slate-100 text-slate-800 border border-slate-300 py-2.5 rounded-xl text-xs font-semibold hover:bg-slate-200 transition-colors cursor-pointer">
                  Schedule In-Person Visit
                </button>
              </div>

              <!-- Landlord Contact Bar -->
              <div class="pt-4 border-t border-slate-200 flex items-center justify-between text-xs">
                <div class="flex items-center gap-2.5">
                  <img [src]="prop.owner.avatar" class="w-9 h-9 rounded-full object-cover border border-slate-300">
                  <div>
                    <div class="font-bold text-slate-900">{{ prop.owner.first_name || prop.owner.username }}</div>
                    <div class="text-[10px] text-emerald-700 font-semibold">✓ Verified Owner</div>
                  </div>
                </div>

                <button (click)="openChat()" class="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors shadow-sm cursor-pointer">
                  💬 Chat
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>

      <!-- SCHEDULE VISIT MODAL -->
      @if (showVisitModal) {
        <div class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
          <div class="max-w-md w-full p-6 rounded-2xl bg-white text-slate-900 border border-slate-200 shadow-2xl space-y-4">
            
            <div class="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 class="font-bold text-slate-900">Schedule In-Person Visit</h3>
              <button (click)="showVisitModal = false" class="text-slate-400 hover:text-slate-900 cursor-pointer">✕</button>
            </div>

            <div class="space-y-3 text-xs">
              <div>
                <label class="block text-slate-700 font-semibold mb-1">Select Visit Date</label>
                <input type="date" [(ngModel)]="visitDate" class="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900">
              </div>

              <div>
                <label class="block text-slate-700 font-semibold mb-1">Preferred Time Slot</label>
                <select [(ngModel)]="visitSlot" class="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900">
                  <option value="10:00 AM - 12:00 PM">10:00 AM - 12:00 PM</option>
                  <option value="02:00 PM - 04:00 PM">02:00 PM - 04:00 PM</option>
                  <option value="05:00 PM - 07:00 PM">05:00 PM - 07:00 PM</option>
                </select>
              </div>

              <div>
                <label class="block text-slate-700 font-semibold mb-1">Notes for Owner (Optional)</label>
                <textarea [(ngModel)]="visitNotes" placeholder="e.g. Bringing parent along..." class="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 h-20"></textarea>
              </div>
            </div>

            <button (click)="submitVisit(prop.id)" class="w-full bg-slate-900 text-white py-2.5 rounded-xl text-xs font-bold hover:bg-slate-800 shadow-sm transition-colors cursor-pointer">
              Confirm Schedule Request
            </button>

          </div>
        </div>
      }

      <!-- REQUEST BOOKING MODAL -->
      @if (showBookingModal) {
        <div class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
          <div class="max-w-md w-full p-6 rounded-2xl bg-white text-slate-900 border border-slate-200 shadow-2xl space-y-4">
            
            <div class="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 class="font-bold text-slate-900">Digital Booking Request</h3>
              <button (click)="showBookingModal = false" class="text-slate-400 hover:text-slate-900 cursor-pointer">✕</button>
            </div>

            <div class="p-3.5 rounded-xl bg-slate-900 text-white text-xs space-y-1.5 shadow-md">
              <div class="flex justify-between"><span class="text-slate-300">Monthly Rent:</span> <span class="font-bold text-white">₹{{ prop.rent_per_month | number }}</span></div>
              <div class="flex justify-between"><span class="text-amber-300 font-semibold">🛡️ Security Fee (To Owner):</span> <span class="font-bold text-amber-300">₹{{ prop.security_deposit | number }}</span></div>
              <div class="flex justify-between border-t border-slate-700 pt-1.5 text-white font-extrabold">
                <span>Move-in Total Payable:</span>
                <span>₹{{ (prop.rent_per_month + prop.security_deposit) | number }}</span>
              </div>
            </div>

            <div class="space-y-3 text-xs">
              <div>
                <label class="block text-slate-700 font-semibold mb-1">Target Move-in Date</label>
                <input type="date" [(ngModel)]="moveInDate" class="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900">
              </div>

              <div>
                <label class="block text-slate-700 font-semibold mb-1">Agreement Tenure (Months)</label>
                <select [(ngModel)]="tenureMonths" class="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900">
                  <option [value]="11">11 Months (Standard Academic Year)</option>
                  <option [value]="6">6 Months (Semester)</option>
                </select>
              </div>
            </div>

            <button (click)="submitBooking(prop)" class="w-full bg-slate-900 text-white py-2.5 rounded-xl text-xs font-bold hover:bg-slate-800 shadow-sm transition-colors cursor-pointer">
              Send Booking & Security Fee Request
            </button>

          </div>
        </div>
      }

    }
  `
})
export class DetailComponent implements OnInit {
  propertyService = inject(PropertyService);
  bookingService = inject(BookingService);
  chatService = inject(ChatService);
  route = inject(ActivatedRoute);
  router = inject(Router);

  property = signal<Property | null>(null);
  selectedImage = '';
  activeTab: 'GALLERY' | 'TOUR360' = 'GALLERY';
  panoramaOffset = 0;

  showVisitModal = false;
  visitDate = '2026-08-15';
  visitSlot = '10:00 AM - 12:00 PM';
  visitNotes = '';

  showBookingModal = false;
  moveInDate = '2026-09-01';
  tenureMonths = 11;

  ngOnInit() {
    const id = +this.route.snapshot.params['id'];
    this.propertyService.getPropertyById(id).subscribe(p => {
      this.property.set(p);
      if (p.media?.length) {
        this.selectedImage = p.media[0].url;
      }
    });
  }

  panLeft() {
    this.panoramaOffset = Math.min(100, this.panoramaOffset + 40);
  }

  panRight() {
    this.panoramaOffset = Math.max(-100, this.panoramaOffset - 40);
  }

  submitVisit(propId: number) {
    this.bookingService.scheduleVisit({
      property: propId,
      scheduled_date: this.visitDate,
      preferred_time_slot: this.visitSlot,
      notes: this.visitNotes
    }).subscribe(() => {
      this.showVisitModal = false;
      alert('Visit scheduled successfully! You can view it under My Bookings.');
    });
  }

  submitBooking(prop: Property) {
    this.bookingService.createBooking({
      property: prop.id,
      move_in_date: this.moveInDate,
      duration_months: this.tenureMonths,
      total_amount: prop.rent_per_month,
      deposit_amount: prop.security_deposit
    }).subscribe(() => {
      this.showBookingModal = false;
      this.router.navigate(['/student']);
    });
  }

  openChat() {
    this.router.navigate(['/student']);
  }
}
