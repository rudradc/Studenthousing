import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AnalyticsService } from '../../../core/services/analytics.service';
import { PropertyService } from '../../../core/services/property.service';
import { BookingService } from '../../../core/services/booking.service';

@Component({
  selector: 'app-owner-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <!-- Top Padding pt-28 ensures header never overlaps title -->
    <div class="max-w-7xl mx-auto px-4 pt-28 pb-16 space-y-8 bg-slate-50 text-slate-900 min-h-screen">
      
      <!-- Header Bar -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span class="text-xs font-semibold text-rose-500 uppercase tracking-wider">PROPERTY MANAGEMENT & SETTLEMENTS</span>
          <h1 class="text-3xl font-extrabold tracking-tight text-slate-900 mt-1">Property Performance & Analytics</h1>
        </div>

        <div class="flex items-center gap-3">
          <button (click)="showQrModal = true" class="bg-white text-slate-800 border border-slate-300 hover:bg-slate-100 px-4 py-2.5 rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center gap-2">
            <span>📱 Payment Settings</span>
          </button>

          <button (click)="showAddModal = true" class="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-slate-800 shadow-sm transition-colors">
            + Create Property Listing
          </button>
        </div>
      </div>

      <!-- BENTO GRID ANALYTICS -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div class="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
          <div class="text-xs text-slate-500 font-bold uppercase">Monthly Revenue</div>
          <div class="text-2xl font-extrabold text-emerald-600">₹{{ analyticsService.ownerStats().total_revenue | number }}</div>
          <div class="text-[11px] text-emerald-700 font-medium">▲ Direct & QR Settlements</div>
        </div>

        <div class="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
          <div class="text-xs text-slate-500 font-bold uppercase">Occupancy Rate</div>
          <div class="text-2xl font-extrabold text-slate-900">{{ analyticsService.ownerStats().occupancy_rate }}%</div>
          <div class="text-[11px] text-slate-600 font-medium">14 of 16 Units Occupied</div>
        </div>

        <div class="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
          <div class="text-xs text-slate-500 font-bold uppercase">Listing Impressions</div>
          <div class="text-2xl font-extrabold text-slate-900">{{ analyticsService.ownerStats().views_count | number }}</div>
          <div class="text-[11px] text-slate-500">High search activity</div>
        </div>

        <div class="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
          <div class="text-xs text-slate-500 font-bold uppercase">Pending Reservations</div>
          <div class="text-2xl font-extrabold text-amber-600">{{ analyticsService.ownerStats().pending_bookings }} Pending</div>
          <div class="text-[11px] text-amber-700 font-medium">Action Required</div>
        </div>

      </div>

      <!-- LANDLORD UPI QR CODE SETUP CARD -->
      <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div class="space-y-1">
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px] border border-emerald-200 uppercase">DIRECT PAYMENTS ACTIVE</span>
            <h3 class="font-bold text-slate-900 text-base">Direct UPI Payment Settlement</h3>
          </div>
          <p class="text-xs text-slate-600">Tenants can scan this QR code using Google Pay, PhonePe, or Paytm to submit rent and security deposit payments directly.</p>
          <div class="text-xs text-slate-900 font-mono pt-1">Registered VPA: <strong>{{ ownerUpiId }}</strong></div>
        </div>

        <div class="flex items-center gap-4">
          <div class="p-2 rounded-xl bg-white border border-slate-200 shadow-md">
            <img [src]="'https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=upi://pay?pa=' + ownerUpiId + '%26pn=Rajesh%20Sharma'" alt="Landlord QR" class="w-16 h-16">
          </div>
          <button (click)="showQrModal = true" class="btn-airbnb-outline text-xs py-2 px-4">
            Configure UPI & QR
          </button>
        </div>
      </div>

      <!-- BOOKING REQUESTS APPROVAL QUEUE -->
      <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
        <h3 class="font-bold text-slate-900 text-base">Tenant Booking Requests & Digital Lease Agreements</h3>
        
        @for (booking of bookingService.bookings(); track booking.id) {
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
            <div>
              <div class="font-bold text-slate-900 text-sm">Reservation Request — Alex Chen</div>
              <div class="text-slate-500 mt-0.5">Property: {{ booking.property_details?.title || 'CyberLiving Neo PG' }}</div>
              <div class="text-slate-700 font-mono mt-0.5">Move-in Date: {{ booking.move_in_date }}  •  Monthly Rent: ₹{{ booking.total_amount | number }}  •  Security Deposit: ₹{{ booking.deposit_amount | number }}</div>
            </div>

            <div class="flex items-center gap-2">
              @if (booking.status === 'REQUESTED') {
                <button (click)="approveBooking(booking.id)" class="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 transition-colors shadow-sm">
                  ✓ Approve Booking
                </button>
                <button (click)="rejectBooking(booking.id)" class="px-3 py-2 rounded-xl bg-rose-100 text-rose-700 hover:bg-rose-200 transition-colors font-semibold">
                  Decline
                </button>
              } @else {
                <span class="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold border border-emerald-300">
                  {{ booking.status }}
                </span>
              }
            </div>
          </div>
        }
      </div>

      <!-- MY PROPERTIES LISTING MANAGER -->
      <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
        <h3 class="font-bold text-slate-900 text-base">Active Property Listings</h3>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          @for (prop of propertyService.properties(); track prop.id) {
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
              <div class="flex items-center gap-3">
                <img [src]="prop.media?.[0]?.url || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800'" class="w-16 h-12 rounded-lg object-cover border border-slate-200">
                <div>
                  <div class="font-bold text-slate-900 truncate max-w-[200px]">{{ prop.title }}</div>
                  <div class="text-slate-600 font-mono">₹{{ prop.rent_per_month | number }}/mo  •  Security Deposit: ₹{{ prop.security_deposit | number }}</div>
                </div>
              </div>

              <span class="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] border border-emerald-300 uppercase">
                ACTIVE
              </span>
            </div>
          }
        </div>
      </div>

      <!-- OWNER UPI QR CODE EDIT MODAL -->
      @if (showQrModal) {
        <div class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
          <div class="max-w-md w-full p-6 rounded-2xl bg-white text-slate-900 border border-slate-200 shadow-2xl space-y-4 text-xs">
            
            <div class="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 class="font-bold text-slate-900">UPI Payment Configuration</h3>
              <button (click)="showQrModal = false" class="text-slate-400 hover:text-slate-900">✕</button>
            </div>

            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div>
                <label class="block text-slate-500 font-medium mb-1">Virtual Payment Address (VPA / UPI ID)</label>
                <input type="text" [(ngModel)]="ownerUpiId" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 font-mono text-xs focus:ring-2 focus:ring-slate-900">
              </div>

              <div class="text-center pt-2">
                <div class="inline-block p-3 rounded-2xl bg-white border border-slate-200 shadow-md">
                  <img [src]="'https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=upi://pay?pa=' + ownerUpiId + '%26pn=Rajesh%20Sharma'" alt="QR Code Preview" class="w-36 h-36 mx-auto">
                </div>
                <p class="text-[11px] text-slate-600 font-mono mt-2">Scannable Payment QR Code (Rent & Deposit)</p>
              </div>
            </div>

            <button (click)="saveQrSettings()" class="w-full bg-slate-900 text-white py-2.5 rounded-xl font-bold text-xs shadow-sm">
              Save Payment Configuration
            </button>

          </div>
        </div>
      }

      <!-- ADD PROPERTY MULTI-STEP WIZARD MODAL -->
      @if (showAddModal) {
        <div class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
          <div class="max-w-lg w-full p-6 rounded-2xl bg-white text-slate-900 border border-slate-200 shadow-2xl space-y-4">
            
            <div class="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 class="font-bold text-slate-900">Create Property Listing</h3>
              <button (click)="showAddModal = false" class="text-slate-400 hover:text-slate-900">✕</button>
            </div>

            <div class="space-y-3 text-xs">
              <div>
                <label class="block text-slate-500 font-medium mb-1">Property Title</label>
                <input type="text" [(ngModel)]="newProp.title" placeholder="e.g. Apex Student Studio near Campus" class="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900">
              </div>

              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-slate-500 font-medium mb-1">Property Category</label>
                  <select [(ngModel)]="newProp.property_type" class="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900">
                    <option value="PG">PG</option>
                    <option value="HOSTEL">Hostel</option>
                    <option value="FLAT">Flat</option>
                    <option value="SHARED">Shared Room</option>
                  </select>
                </div>
                <div>
                  <label class="block text-slate-500 font-medium mb-1">Occupancy Policy</label>
                  <select [(ngModel)]="newProp.gender_policy" class="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900">
                    <option value="ANY">Co-ed (All Welcome)</option>
                    <option value="BOYS">Male Tenants Only</option>
                    <option value="GIRLS">Female Tenants Only</option>
                  </select>
                </div>
              </div>

              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-slate-500 font-medium mb-1">Monthly Rent (₹)</label>
                  <input type="number" [(ngModel)]="newProp.rent_per_month" class="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900">
                </div>
                <div>
                  <label class="block text-slate-500 font-medium mb-1">Security Deposit (₹)</label>
                  <input type="number" [(ngModel)]="newProp.security_deposit" class="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900">
                </div>
              </div>

              <div>
                <label class="block text-slate-500 font-medium mb-1">Property Description</label>
                <textarea [(ngModel)]="newProp.description" placeholder="Provide property highlights, available amenities, and tenancy policies..." class="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 h-20"></textarea>
              </div>

              <div>
                <label class="block text-slate-500 font-medium mb-1">Cover Image URL</label>
                <input type="text" [(ngModel)]="newProp.image_url" placeholder="https://images.unsplash.com/..." class="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900">
              </div>
            </div>

            <button (click)="saveProperty()" class="w-full bg-slate-900 text-white py-2.5 rounded-xl font-bold text-xs shadow-sm hover:bg-slate-800">
              Publish Property Listing
            </button>

          </div>
        </div>
      }

    </div>
  `
})
export class OwnerDashboardComponent implements OnInit {
  analyticsService = inject(AnalyticsService);
  propertyService = inject(PropertyService);
  bookingService = inject(BookingService);

  showAddModal = false;
  showQrModal = false;
  ownerUpiId = 'rajesh.sharma@okicici';

  newProp = {
    title: '',
    description: '',
    property_type: 'PG',
    gender_policy: 'ANY',
    furnishing: 'FULLY',
    address: 'Near Campus',
    rent_per_month: 12000,
    security_deposit: 10000,
    distance_to_university_km: 0.8,
    image_url: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800'
  };

  ngOnInit() {
    this.analyticsService.getOwnerAnalytics().subscribe();
  }

  saveQrSettings() {
    this.showQrModal = false;
    alert(`UPI payment configuration updated successfully. Active VPA: ${this.ownerUpiId}`);
  }

  approveBooking(bookingId: number) {
    this.bookingService.updateBookingStatus(bookingId, 'APPROVED').subscribe(() => {
      alert('Booking request approved. The tenant has been notified to proceed with payment.');
    });
  }

  rejectBooking(bookingId: number) {
    this.bookingService.updateBookingStatus(bookingId, 'REJECTED').subscribe();
  }

  saveProperty() {
    if (!this.newProp.title) return;
    this.propertyService.addProperty(this.newProp).subscribe(() => {
      this.showAddModal = false;
      alert('Property listing published successfully.');
    });
  }
}

