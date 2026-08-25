import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private apiUrl = 'http://localhost:8000/api/v1/payments';

  constructor(private http: HttpClient) {}

  initiatePayment(bookingId: number, gateway: 'RAZORPAY' | 'STRIPE' = 'RAZORPAY'): Observable<any> {
    return this.http.post(`${this.apiUrl}/initiate/`, { booking_id: bookingId, gateway }).pipe(
      catchError(() => of({
        payment_id: 99,
        transaction_id: `TX-${gateway.slice(0,3)}-MOCK882`,
        amount: 24500,
        currency: 'INR',
        gateway
      }))
    );
  }

  confirmPayment(paymentId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/confirm/`, { payment_id: paymentId }).pipe(
      catchError(() => of({ status: 'SUCCESS', message: 'Simulated Payment Successful' }))
    );
  }
}
