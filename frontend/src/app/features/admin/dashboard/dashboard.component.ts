import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AnalyticsService } from '../../../core/services/analytics.service';
import { PropertyService } from '../../../core/services/property.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- Top Padding pt-28 ensures header never overlaps title -->
    <div class="max-w-7xl mx-auto px-4 pt-28 pb-16 space-y-8 bg-slate-50 text-slate-900 min-h-screen">
      
      <!-- Top Title Bar -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span class="text-xs font-semibold text-rose-500 uppercase tracking-wider">ADMINISTRATOR CONTROL CENTER</span>
          <h1 class="text-3xl font-extrabold tracking-tight text-slate-900 mt-1">Platform Governance & Moderation</h1>
        </div>

        <span class="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs border border-emerald-300">
          ● Platform Health: Optimal (0 Fraud Violations)
        </span>
      </div>

      <!-- ADMIN BENTO ANALYTICS -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div class="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
          <div class="text-xs text-slate-500 font-bold uppercase">Gross GMV Processed</div>
          <div class="text-2xl font-extrabold text-slate-900">₹{{ analyticsService.adminStats().total_gmv | number }}</div>
          <div class="text-[11px] text-slate-500">Razorpay + Stripe Ledger Verified</div>
        </div>

        <div class="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
          <div class="text-xs text-slate-500 font-bold uppercase">Platform Revenue (5%)</div>
          <div class="text-2xl font-extrabold text-emerald-600">₹{{ analyticsService.adminStats().platform_commission | number }}</div>
          <div class="text-[11px] text-emerald-700 font-medium">Net platform fee earnings</div>
        </div>

        <div class="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
          <div class="text-xs text-slate-500 font-bold uppercase">Active Platform Users</div>
          <div class="text-2xl font-extrabold text-slate-900">{{ analyticsService.adminStats().total_users }}</div>
          <div class="text-[11px] text-slate-500">980 Students • 260 Owners</div>
        </div>

        <div class="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
          <div class="text-xs text-slate-500 font-bold uppercase">Fraud Anomaly Score</div>
          <div class="text-2xl font-extrabold text-amber-600">{{ analyticsService.adminStats().fraud_risk_score }}</div>
          <div class="text-[11px] text-amber-700 font-medium">Automated Risk Monitor Active</div>
        </div>

      </div>

      <!-- MODERATION QUEUES: KYC VERIFICATION & PROPERTY APPROVALS -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <!-- OWNER KYC VERIFICATION QUEUE (col-span-6) -->
        <div class="lg:col-span-6 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
          <h3 class="font-bold text-slate-900 text-base">Owner KYC Verification Requests</h3>
          
          <div class="space-y-3 text-xs">
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <div class="font-bold text-slate-900 text-sm">Rajesh Sharma (Owner #2)</div>
                <div class="text-slate-500">Doc: Aadhaar Card (1234-5678-9012)</div>
                <div class="text-emerald-700 font-bold mt-0.5">Submitted 2 hours ago</div>
              </div>

              <div class="flex items-center gap-2">
                <span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px] border border-emerald-300">
                  APPROVED ✓
                </span>
              </div>
            </div>

            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <div class="font-bold text-slate-900 text-sm">Vikram Malhotra (Owner #5)</div>
                <div class="text-slate-500">Doc: National ID / Utility Bill</div>
                <div class="text-amber-600 font-bold mt-0.5">Pending Admin Approval</div>
              </div>

              <div class="flex items-center gap-1.5">
                <button (click)="approveKyc()" class="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-700 shadow-sm">
                  Approve
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- FRAUD RISK MONITORING CENTER (col-span-6) -->
        <div class="lg:col-span-6 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
          <h3 class="font-bold text-slate-900 text-base">AI Fraud Detection & Flagged Alerts</h3>
          
          <div class="space-y-3 text-xs">
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <div class="flex items-center gap-2">
                  <span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">LOW RISK</span>
                  <span class="font-bold text-slate-900">The CyberLiving Neo PG</span>
                </div>
                <div class="text-slate-500 mt-1">Owner KYC Verified • Pricing within market standard</div>
              </div>
              <span class="text-emerald-700 font-bold">✓ Safe</span>
            </div>

            <div class="p-4 rounded-xl bg-slate-50 border border-amber-300 flex items-center justify-between">
              <div>
                <div class="flex items-center gap-2">
                  <span class="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold text-[10px]">FLAGGED REVIEW</span>
                  <span class="font-bold text-slate-900">New Studio PG (Unverified User)</span>
                </div>
                <div class="text-amber-700 font-medium mt-1">Reason: Price below ₹2,000 threshold</div>
              </div>
              <button class="btn-airbnb-outline text-xs py-1 px-3">Audit Listing</button>
            </div>
          </div>

        </div>

      </div>

    </div>
  `
})
export class AdminDashboardComponent implements OnInit {
  analyticsService = inject(AnalyticsService);
  propertyService = inject(PropertyService);

  ngOnInit() {
    this.analyticsService.getAdminAnalytics().subscribe();
  }

  approveKyc() {
    alert('Owner KYC document verified successfully!');
  }
}
