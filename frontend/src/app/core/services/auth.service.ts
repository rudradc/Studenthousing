import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { User, UserRole } from '../models/staynest.models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8000/api/v1/accounts';

  // Reactive state signals
  currentUser = signal<User | null>({
    id: 1,
    username: 'student',
    email: 'student@staynest.com',
    first_name: 'Alex',
    last_name: 'Chen',
    role: 'STUDENT',
    phone: '+91 98765 43210',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300',
    is_verified: true
  });

  activeRole = signal<UserRole>('STUDENT');

  constructor(private http: HttpClient) {
    const savedUser = localStorage.getItem('staynest_user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        this.currentUser.set(parsed);
        this.activeRole.set(parsed.role || 'STUDENT');
      } catch (e) {}
    }
  }

  // Switch role test-drive helper (Student <-> Owner <-> Admin)
  switchRole(newRole: UserRole) {
    this.activeRole.set(newRole);
    const curr = this.currentUser();
    if (curr) {
      const updated: User = {
        ...curr,
        role: newRole,
        username: newRole.toLowerCase(),
        first_name: newRole === 'STUDENT' ? 'Alex' : newRole === 'OWNER' ? 'Rajesh' : 'Sarah',
        avatar: newRole === 'STUDENT' 
          ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300' 
          : newRole === 'OWNER' 
            ? 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300' 
            : 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300'
      };
      this.currentUser.set(updated);
      localStorage.setItem('staynest_user', JSON.stringify(updated));
    }
  }

  login(credentials: { username: string; password: string }): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login/`, credentials).pipe(
      tap(res => {
        if (res.user && res.tokens) {
          this.currentUser.set(res.user);
          this.activeRole.set(res.user.role);
          localStorage.setItem('staynest_token', res.tokens.access);
          localStorage.setItem('staynest_user', JSON.stringify(res.user));
        }
      }),
      catchError(err => {
        // Fallback for mock mode if backend server is not running
        const mockRole: UserRole = credentials.username.includes('owner') ? 'OWNER' : credentials.username.includes('admin') ? 'ADMIN' : 'STUDENT';
        const mockUser: User = {
          id: 1,
          username: credentials.username || 'student',
          email: `${credentials.username || 'user'}@staynest.com`,
          role: mockRole,
          first_name: 'Demo',
          last_name: 'User',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300'
        };
        this.currentUser.set(mockUser);
        this.activeRole.set(mockRole);
        return of({ user: mockUser, tokens: { access: 'mock-jwt-token' } });
      })
    );
  }

  logout() {
    this.currentUser.set(null);
    localStorage.removeItem('staynest_token');
    localStorage.removeItem('staynest_user');
  }
}
