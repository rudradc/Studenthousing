import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {
  private apiUrl = 'http://localhost:8000/api/v1/analytics';

  ownerStats = signal<any>({
    total_properties: 3,
    live_properties: 3,
    total_bookings: 14,
    total_revenue: 203000,
    occupancy_rate: 92.4,
    pending_visits: 2,
    pending_bookings: 1,
    views_count: 4260
  });

  adminStats = signal<any>({
    total_users: 1240,
    students_count: 980,
    owners_count: 260,
    total_properties: 420,
    pending_properties: 5,
    pending_kyc: 3,
    total_gmv: 4850000,
    platform_commission: 242500,
    fraud_risk_score: 'Low (0.8%)'
  });

  constructor(private http: HttpClient) {}

  getOwnerAnalytics(): Observable<any> {
    return this.http.get(`${this.apiUrl}/owner/`).pipe(
      tap(res => this.ownerStats.set(res)),
      catchError(() => of(this.ownerStats()))
    );
  }

  getAdminAnalytics(): Observable<any> {
    return this.http.get(`${this.apiUrl}/admin/`).pipe(
      tap(res => this.adminStats.set(res)),
      catchError(() => of(this.adminStats()))
    );
  }
}
