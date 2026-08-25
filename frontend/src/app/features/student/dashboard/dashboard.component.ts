import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BookingService } from '../../../core/services/booking.service';
import { ChatService } from '../../../core/services/chat.service';
import { PaymentService } from '../../../core/services/payment.service';
import { PropertyService } from '../../../core/services/property.service';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <!-- Top Padding pt-28 ensures header never overlaps title -->
    <div class="max-w-7xl mx-auto px-4 pt-28 pb-16 space-y-8 bg-slate-50 text-slate-900 min-h-screen">
      
      <!-- Page Title & Header Bar -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span class="text-xs font-semibold text-rose-500 uppercase tracking-wider">MY RESERVATIONS & PAYMENTS</span>
          <h1 class="text-3xl font-extrabold tracking-tight text-slate-900 mt-1">Bookings & Scheduled Visits</h1>
        </div>

        <div class="flex items-center gap-2">
          <button 
            (click)="activeSubTab = 'BOOKINGS'"
            [class]="activeSubTab === 'BOOKINGS' ? 'bg-slate-900 text-white font-bold shadow-sm' : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'"
            class="px-4 py-2 rounded-xl text-xs transition-colors">
            My Bookings ({{ bookingService.bookings().length }})
          </button>
          <button 
            (click)="activeSubTab = 'VISITS'"
            [class]="activeSubTab === 'VISITS' ? 'bg-slate-900 text-white font-bold shadow-sm' : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'"
            class="px-4 py-2 rounded-xl text-xs transition-colors">
            Scheduled Visits ({{ bookingService.visitSchedules().length }})
          </button>
          <button 
            (click)="activeSubTab = 'CHAT'"
            [class]="activeSubTab === 'CHAT' ? 'bg-slate-900 text-white font-bold shadow-sm' : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'"
            class="px-4 py-2 rounded-xl text-xs transition-colors">
            Landlord Messaging 💬
          </button>
        </div>
      </div>

      <!-- MAIN CONTENT SECTION -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <!-- LEFT: BOOKINGS / VISITS / CHAT LIST (col-span-8) -->
        <div class="lg:col-span-8 space-y-6">
          
          @if (activeSubTab === 'BOOKINGS') {
            @for (booking of bookingService.bookings(); track booking.id) {
              <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-5">
                
                <div class="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div>
                    <span class="text-[10px] font-mono text-slate-400">RESERVATION REF #{{ booking.id }}</span>
                    <h3 class="font-bold text-slate-900 text-lg">
                      {{ booking.property_details?.title || 'CyberLiving Neo PG' }}
                    </h3>
                  </div>

                  <!-- Status Pill -->
                  <span 
                    [class]="booking.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-800 border-emerald-300' : booking.status === 'PAID' ? 'bg-cyan-100 text-cyan-800 border-cyan-300' : 'bg-amber-100 text-amber-800 border-amber-300'"
                    class="px-3.5 py-1 rounded-full text-xs font-mono font-bold border uppercase">
                    ● {{ booking.status }}
                  </span>
                </div>

                <!-- Booking Itemized Rent & Security Deposit Grid -->
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                  <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span class="text-slate-500 block">Move-in Date</span>
                    <span class="font-bold text-slate-900 mt-1 block">{{ booking.move_in_date }}</span>
                  </div>
                  <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span class="text-slate-500 block">Lease Duration</span>
                    <span class="font-bold text-slate-900 mt-1 block">{{ booking.duration_months }} Months</span>
                  </div>
                  <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span class="text-slate-500 block">Monthly Rent</span>
                    <span class="font-extrabold text-slate-900 mt-1 block">₹{{ booking.total_amount | number }}</span>
                  </div>
                  <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span class="text-slate-500 block">Security Deposit</span>
                    <span class="font-bold text-rose-600 mt-1 block">₹{{ booking.deposit_amount | number }}</span>
                  </div>
                </div>

                <!-- Action Toolbar -->
                <div class="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  
                  <!-- Agreement PDF Download Trigger -->
                  <button (click)="viewAgreement(booking)" class="text-xs text-slate-700 hover:text-slate-900 flex items-center gap-1.5 font-mono">
                    <span>📄 Digital Lease Agreement</span>
                  </button>

                  <!-- Pay Rent & Security Deposit Button -->
                  @if (booking.status === 'APPROVED') {
                    <div class="flex items-center gap-2">
                      <button (click)="openPaymentModal(booking)" class="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors shadow-sm flex items-center gap-2">
                        <span>📲 Pay Rent & Security Deposit</span>
                      </button>
                    </div>
                  } @else if (booking.status === 'PAID') {
                    <div class="flex items-center gap-2">
                      <span class="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-300">
                        ✓ Payment Transferred to Landlord
                      </span>
                      <button (click)="viewReceipt(booking)" class="btn-airbnb-outline text-xs py-1 px-3">
                        View Receipt
                      </button>
                    </div>
                  }
                </div>

              </div>
            }
          }

          @if (activeSubTab === 'VISITS') {
            @for (visit of bookingService.visitSchedules(); track visit.id) {
              <div class="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-between text-xs">
                <div>
                  <div class="font-bold text-slate-900 text-sm">{{ visit.property_details?.title || 'Vanguard Girls Residency' }}</div>
                  <div class="text-slate-500 mt-1">📅 Scheduled Visit: {{ visit.scheduled_date }} | {{ visit.preferred_time_slot }}</div>
                  @if (visit.notes) {
                    <div class="text-slate-400 mt-0.5">Notes: {{ visit.notes }}</div>
                  }
                </div>

                <span class="px-3 py-1 rounded-full bg-slate-100 text-slate-900 border border-slate-300 font-bold uppercase">
                  {{ visit.status }}
                </span>
              </div>
            }
          }

          @if (activeSubTab === 'CHAT') {
            <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
              
              <div class="flex items-center justify-between border-b border-slate-200 pb-3">
                <div class="flex items-center gap-3">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300" class="w-9 h-9 rounded-full object-cover border border-slate-300">
                  <div>
                    <div class="font-bold text-slate-900 text-sm">Rajesh Sharma (Property Owner)</div>
                    <div class="text-[10px] text-emerald-600 font-semibold">VPA: rajesh.sharma&#64;okicici • Direct Payments Active</div>
                  </div>
                </div>
              </div>

              <!-- Message Stream -->
              <div class="h-64 overflow-y-auto space-y-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                @for (msg of chatService.activeMessages(); track msg.id) {
                  <div [class]="msg.sender_name === 'student' ? 'ml-auto bg-slate-900 text-white' : 'mr-auto bg-white border border-slate-200 text-slate-800'"
                       class="max-w-[75%] p-3 rounded-2xl shadow-sm">
                    <div class="text-[10px] text-slate-400 mb-1 font-mono">{{ msg.sender_name }} • {{ msg.timestamp }}</div>
                    <div>{{ msg.content }}</div>
                  </div>
                }
              </div>

              <!-- Message Input Bar -->
              <div class="flex gap-2">
                <input 
                  type="text" 
                  [(ngModel)]="chatText" 
                  (keyup.enter)="sendChat()"
                  placeholder="Inquire with landlord regarding property or payment confirmation..." 
                  class="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900">
                
                <button (click)="sendChat()" class="bg-slate-900 text-white font-bold py-2.5 px-5 rounded-xl text-xs hover:bg-slate-800 shadow-sm">
                  Send
                </button>
              </div>

            </div>
          }

        </div>

        <!-- RIGHT: SAVED WISHLIST (col-span-4) -->
        <div class="lg:col-span-4 space-y-4">
          <div class="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
            <h3 class="font-bold text-slate-900 text-sm">Saved Wishlist ({{ propertyService.savedProperties().length }})</h3>
            
            @for (prop of propertyService.savedProperties(); track prop.id) {
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                <div class="truncate pr-2">
                  <div class="font-bold text-slate-900 truncate">{{ prop.title }}</div>
                  <div class="text-slate-600 font-mono">₹{{ prop.rent_per_month | number }}/mo • Deposit ₹{{ prop.security_deposit | number }}</div>
                </div>

                <a [routerLink]="['/properties', prop.id]" class="btn-airbnb-outline text-[11px] py-1 px-2.5">
                  View
                </a>
              </div>
            } @empty {
              <p class="text-xs text-slate-500">No saved properties yet. Click ♥ on any listing to save.</p>
            }
          </div>
        </div>

      </div>

      <!-- AGREEMENT PDF PREVIEW MODAL -->
      @if (selectedAgreementBooking) {
        <div class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
          <div class="max-w-lg w-full p-6 rounded-2xl bg-white text-slate-900 border border-slate-200 shadow-2xl space-y-4 text-xs">
            <div class="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 class="font-bold text-slate-900">Digital Lease Agreement & Terms</h3>
              <button (click)="selectedAgreementBooking = null" class="text-slate-400 hover:text-slate-900">✕</button>
            </div>

            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 font-mono text-[11px]">
              <div class="text-rose-500 font-bold border-b border-slate-200 pb-1">STAYNEST DIGITAL LEASE CONTRACT</div>
              <div>AGREEMENT ID: AGR-882FA910</div>
              <div>TENANT: Alex Chen</div>
              <div>LANDLORD: Rajesh Sharma</div>
              <div>LANDLORD VPA: rajesh.sharma&#64;okicici</div>
              <div>PROPERTY: {{ selectedAgreementBooking.property_details?.title || 'CyberLiving Neo PG' }}</div>
              <div>MONTHLY RENT: ₹{{ selectedAgreementBooking.total_amount | number }}</div>
              <div class="text-rose-600 font-bold">REFUNDABLE SECURITY DEPOSIT: ₹{{ selectedAgreementBooking.deposit_amount | number }}</div>
              <p class="text-[10px] text-slate-500 pt-2 border-t border-slate-200">Note: The Security Deposit is fully refundable upon tenancy completion and property inspection.</p>
            </div>

            <button (click)="selectedAgreementBooking = null" class="w-full bg-slate-900 text-white py-2.5 rounded-xl font-bold text-xs shadow-sm">
              Close Document
            </button>
          </div>
        </div>
      }

      <!-- ITEMIZE PAYMENT MODAL WITH LANDLORD UPI QR CODE -->
      @if (paymentBooking) {
        <div class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
          <div class="max-w-md w-full p-6 rounded-2xl bg-white text-slate-900 border border-slate-200 shadow-2xl space-y-5">
            
            <div class="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 class="font-bold text-slate-900">Payment & Deposit Settlement</h3>
                <p class="text-[11px] text-slate-500">Direct Transfer to Property Owner Rajesh Sharma</p>
              </div>
              <button (click)="paymentBooking = null" class="text-slate-400 hover:text-slate-900">✕</button>
            </div>

            <!-- Payment Method Tabs -->
            <div class="flex gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs">
              <button 
                (click)="selectedGateway = 'UPI_QR'"
                [class]="selectedGateway === 'UPI_QR' ? 'bg-slate-900 text-white font-bold shadow-sm' : 'text-slate-600 hover:text-slate-900'"
                class="flex-1 py-1.5 rounded-lg transition-colors">
                📱 Direct UPI QR
              </button>
              <button 
                (click)="selectedGateway = 'RAZORPAY'"
                [class]="selectedGateway === 'RAZORPAY' ? 'bg-slate-900 text-white font-bold shadow-sm' : 'text-slate-600 hover:text-slate-900'"
                class="flex-1 py-1.5 rounded-lg transition-colors">
                Razorpay
              </button>
              <button 
                (click)="selectedGateway = 'STRIPE'"
                [class]="selectedGateway === 'STRIPE' ? 'bg-slate-900 text-white font-bold shadow-sm' : 'text-slate-600 hover:text-slate-900'"
                class="flex-1 py-1.5 rounded-lg transition-colors">
                Stripe
              </button>
            </div>

            <!-- Itemized Charges breakdown -->
            <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2">
              <div class="flex justify-between items-center">
                <span class="text-slate-600">🏢 First Month Rent:</span> 
                <span class="font-bold text-slate-900">₹{{ paymentBooking.total_amount | number }}</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-rose-600 font-semibold">🛡️ Security Deposit:</span> 
                <span class="font-bold text-rose-600">₹{{ paymentBooking.deposit_amount | number }}</span>
              </div>
              <div class="flex justify-between border-t border-slate-200 pt-1.5 text-sm font-extrabold text-slate-900">
                <span>Total Amount Payable:</span>
                <span>₹{{ (paymentBooking.total_amount + paymentBooking.deposit_amount) | number }}</span>
              </div>
            </div>

            <!-- UPI QR CODE SCANNER VIEW -->
            @if (selectedGateway === 'UPI_QR') {
              <div class="p-4 rounded-xl bg-slate-100 border border-slate-300 text-center space-y-3">
                <span class="text-xs font-bold text-slate-900 uppercase tracking-wider block">Scan QR via GPay / PhonePe / Paytm</span>
                
                <!-- Generated Landlord QR Code Image -->
                <div class="inline-block p-3 rounded-2xl bg-white shadow-md border border-slate-200">
                  <img 
                    [src]="'https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=upi://pay?pa=rajesh.sharma@okicici%26pn=Rajesh%20Sharma%20StayNest%26am=' + (paymentBooking.total_amount + paymentBooking.deposit_amount) + '%26cu=INR'" 
                    alt="Owner UPI QR Code" 
                    class="w-40 h-40 object-contain mx-auto">
                </div>

                <div class="text-xs space-y-1">
                  <div class="text-slate-900 font-bold">Landlord: Rajesh Sharma</div>
                  <div class="text-slate-700 font-mono font-bold">VPA: rajesh.sharma&#64;okicici</div>
                  <div class="text-[11px] text-slate-500">Total Payable: ₹{{ (paymentBooking.total_amount + paymentBooking.deposit_amount) | number }}</div>
                </div>

                <!-- Simulation UTR input -->
                <div class="pt-2 border-t border-slate-200 flex gap-2">
                  <input 
                    type="text" 
                    [(ngModel)]="utrRef" 
                    placeholder="Enter UTR / Reference Number" 
                    class="flex-1 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 placeholder-slate-400 font-mono">
                  
                  <button (click)="utrRef = 'UTR-' + generateUtr()" class="px-2.5 py-1 bg-slate-200 text-slate-800 rounded text-[10px] font-semibold hover:bg-slate-300">
                    Auto-Fill Ref
                  </button>
                </div>
              </div>
            }

            <!-- Authorization Checkbox -->
            <label class="flex items-start gap-2 text-[11px] text-slate-600 cursor-pointer">
              <input type="checkbox" [(ngModel)]="depositAuthChecked" class="mt-0.5 accent-slate-900 rounded">
              <span>I confirm transferring ₹{{ (paymentBooking.total_amount + paymentBooking.deposit_amount) | number }} directly to landlord Rajesh Sharma.</span>
            </label>

            <button 
              [disabled]="!depositAuthChecked"
              (click)="processPayment()" 
              [class]="depositAuthChecked ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-md' : 'bg-slate-300 text-slate-500 cursor-not-allowed'"
              class="w-full py-3 rounded-xl font-bold text-xs transition-colors">
              {{ selectedGateway === 'UPI_QR' ? '✓ Confirm & Verify Payment' : 'Confirm & Pay ₹' + ((paymentBooking.total_amount + paymentBooking.deposit_amount) | number) }}
            </button>

          </div>
        </div>
      }

      <!-- RECEIPT MODAL -->
      @if (receiptBooking) {
        <div class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
          <div class="max-w-md w-full p-6 rounded-2xl bg-white text-slate-900 border border-slate-200 shadow-2xl space-y-4 text-xs">
            <div class="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 class="font-bold text-slate-900">Payment & Deposit Receipt</h3>
              <button (click)="receiptBooking = null" class="text-slate-400 hover:text-slate-900">✕</button>
            </div>

            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 font-mono text-[11px]">
              <div class="text-emerald-700 font-bold border-b border-slate-200 pb-1">UPI PAYMENT VERIFIED RECEIPT</div>
              <div>TRANSACTION REF / UTR: {{ utrRef || 'UTR-20260806-9941' }}</div>
              <div>TENANT: Alex Chen</div>
              <div>RECIPIENT (LANDLORD): Rajesh Sharma (rajesh.sharma&#64;okicici)</div>
              <div>FIRST MONTH RENT: ₹{{ receiptBooking.total_amount | number }}</div>
              <div class="text-rose-600 font-bold">SECURITY DEPOSIT: ₹{{ receiptBooking.deposit_amount | number }}</div>
              <div class="text-slate-900 font-bold pt-1">TOTAL SETTLED VIA UPI: ₹{{ (receiptBooking.total_amount + receiptBooking.deposit_amount) | number }}</div>
              <div class="text-emerald-700 pt-2 border-t border-slate-200">STATUS: VERIFIED & TRANSFERRED TO LANDLORD</div>
            </div>

            <button (click)="receiptBooking = null" class="w-full bg-slate-900 text-white py-2.5 rounded-xl font-bold text-xs shadow-sm">
              Close Receipt
            </button>
          </div>
        </div>
      }

    </div>
  `
})
export class StudentDashboardComponent {
  bookingService = inject(BookingService);
  chatService = inject(ChatService);
  paymentService = inject(PaymentService);
  propertyService = inject(PropertyService);

  activeSubTab: 'BOOKINGS' | 'VISITS' | 'CHAT' = 'BOOKINGS';
  chatText = '';

  selectedAgreementBooking: any = null;
  paymentBooking: any = null;
  receiptBooking: any = null;
  depositAuthChecked = true;
  selectedGateway: 'UPI_QR' | 'RAZORPAY' | 'STRIPE' = 'UPI_QR';
  utrRef = 'UTR-20260806-9941';

  generateUtr(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  viewAgreement(booking: any) {
    this.selectedAgreementBooking = booking;
  }

  viewReceipt(booking: any) {
    this.receiptBooking = booking;
  }

  openPaymentModal(booking: any) {
    this.paymentBooking = booking;
  }

  processPayment() {
    if (!this.paymentBooking || !this.depositAuthChecked) return;
    const gateway = this.selectedGateway === 'UPI_QR' ? 'RAZORPAY' : this.selectedGateway;
    this.paymentService.initiatePayment(this.paymentBooking.id, gateway).subscribe(res => {
      this.paymentService.confirmPayment(res.payment_id).subscribe(() => {
        this.bookingService.updateBookingStatus(this.paymentBooking.id, 'PAID').subscribe(() => {
          const bookingRef = this.paymentBooking;
          this.paymentBooking = null;
          this.receiptBooking = bookingRef;
          alert('Payment verified successfully. Rent and security deposit have been transferred to landlord Rajesh Sharma.');
        });
      });
    });
  }

  sendChat() {
    if (!this.chatText.trim()) return;
    this.chatService.sendMessage(1, this.chatText, 'student');
    this.chatText = '';
  }
}

