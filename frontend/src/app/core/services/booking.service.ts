import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Booking, VisitSchedule } from '../models/staynest.models';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private apiUrl = 'http://localhost:8000/api/v1/bookings';

  bookings = signal<Booking[]>([
    {
      id: 501,
      student: 1,
      property: 1,
      property_details: {
        id: 1,
        title: 'The CyberLiving Neo PG - Luxury Suite near MIT',
        description: 'Futuristic co-living',
        property_type: 'PG',
        gender_policy: 'BOYS',
        furnishing: 'FULLY',
        address: 'Plot 42, End Point Road, Manipal',
        distance_to_university_km: 0.6,
        latitude: 13.3525,
        longitude: 74.7928,
        rent_per_month: 14500,
        security_deposit: 10000,
        food_included: true,
        ac_available: true,
        wifi_available: true,
        laundry_available: true,
        parking_available: true,
        available_beds: 3,
        total_beds: 6,
        status: 'APPROVED',
        is_featured: true,
        rating_avg: 4.9,
        reviews_count: 24,
        owner: { id: 2, username: 'owner', email: 'owner@staynest.com', role: 'OWNER', first_name: 'Rajesh', last_name: 'Sharma' },
        media: [{ id: 101, media_type: 'IMAGE', url: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800', is_primary: true }]
      },
      move_in_date: '2026-09-01',
      duration_months: 11,
      total_amount: 14500,
      deposit_amount: 10000,
      status: 'APPROVED',
      created_at: '2026-08-05T10:00:00Z'
    }
  ]);

  visitSchedules = signal<VisitSchedule[]>([
    {
      id: 301,
      student: 1,
      property: 2,
      property_details: {
        id: 2,
        title: 'Vanguard Girls Residency',
        description: 'Female hostel',
        property_type: 'HOSTEL',
        gender_policy: 'GIRLS',
        furnishing: 'FULLY',
        address: 'Manipal',
        distance_to_university_km: 0.4,
        latitude: 13.352,
        longitude: 74.793,
        rent_per_month: 16000,
        security_deposit: 12000,
        food_included: true,
        ac_available: true,
        wifi_available: true,
        laundry_available: true,
        parking_available: false,
        available_beds: 2,
        total_beds: 8,
        status: 'APPROVED',
        is_featured: true,
        rating_avg: 4.8,
        reviews_count: 19,
        owner: { id: 2, username: 'owner', email: 'owner@staynest.com', role: 'OWNER' },
        media: [{ id: 201, media_type: 'IMAGE', url: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800', is_primary: true }]
      },
      scheduled_date: '2026-08-10',
      preferred_time_slot: '11:00 AM - 01:00 PM',
      status: 'CONFIRMED'
    }
  ]);

  constructor(private http: HttpClient) {}

  scheduleVisit(visit: any): Observable<VisitSchedule> {
    return this.http.post<VisitSchedule>(`${this.apiUrl}/visits/`, visit).pipe(
      catchError(() => {
        const created: VisitSchedule = {
          id: Date.now(),
          student: 1,
          property: visit.property,
          scheduled_date: visit.scheduled_date,
          preferred_time_slot: visit.preferred_time_slot,
          status: 'PENDING',
          notes: visit.notes
        };
        this.visitSchedules.set([created, ...this.visitSchedules()]);
        return of(created);
      })
    );
  }

  createBooking(bookingReq: any): Observable<Booking> {
    return this.http.post<Booking>(`${this.apiUrl}/`, bookingReq).pipe(
      catchError(() => {
        const created: Booking = {
          id: Date.now(),
          student: 1,
          property: bookingReq.property,
          move_in_date: bookingReq.move_in_date,
          duration_months: bookingReq.duration_months || 11,
          total_amount: bookingReq.total_amount || 14500,
          deposit_amount: bookingReq.deposit_amount || 10000,
          status: 'REQUESTED',
          created_at: new Date().toISOString()
        };
        this.bookings.set([created, ...this.bookings()]);
        return of(created);
      })
    );
  }

  updateBookingStatus(bookingId: number, status: string): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${bookingId}/status/`, { status }).pipe(
      catchError(() => {
        const updated = this.bookings().map(b => b.id === bookingId ? { ...b, status: status as any } : b);
        this.bookings.set(updated);
        return of({ id: bookingId, status });
      })
    );
  }
}
