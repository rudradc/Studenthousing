import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ChatRoom, Message } from '../models/staynest.models';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private apiUrl = 'http://localhost:8000/api/v1/chat';

  chatRooms = signal<ChatRoom[]>([
    {
      id: 1,
      student_details: { id: 1, username: 'student', email: 'student@staynest.com', role: 'STUDENT', first_name: 'Alex' },
      owner_details: { id: 2, username: 'owner', email: 'owner@staynest.com', role: 'OWNER', first_name: 'Rajesh', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300' },
      property_details: {
        id: 1,
        title: 'The CyberLiving Neo PG - Luxury Suite near MIT',
        description: 'PG',
        property_type: 'PG',
        gender_policy: 'BOYS',
        furnishing: 'FULLY',
        address: 'Manipal',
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
        owner: { id: 2, username: 'owner', email: 'owner@staynest.com', role: 'OWNER' }
      },
      last_message: {
        id: 1,
        sender_name: 'owner',
        sender_avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300',
        content: 'Hi Alex! The 300Mbps fiber line and AC room is available for Move-in on Sep 1st.',
        timestamp: '10:45 AM'
      }
    }
  ]);

  activeMessages = signal<Message[]>([
    { id: 1, sender_name: 'student', sender_avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', content: 'Hello Rajesh! Is food customization available for North Indian diet?', timestamp: '10:30 AM' },
    { id: 2, sender_name: 'owner', sender_avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', content: 'Hi Alex! Yes, we offer both South & North Indian thalis prepared fresh daily by our chef.', timestamp: '10:35 AM' },
    { id: 3, sender_name: 'owner', sender_avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', content: 'Hi Alex! The 300Mbps fiber line and AC room is available for Move-in on Sep 1st.', timestamp: '10:45 AM' }
  ]);

  constructor(private http: HttpClient) {}

  sendMessage(roomId: number, content: string, senderName: string): Observable<Message> {
    const newMsg: Message = {
      id: Date.now(),
      sender_name: senderName,
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    this.activeMessages.set([...this.activeMessages(), newMsg]);
    return of(newMsg);
  }
}
