import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { Property, University } from '../models/staynest.models';

@Injectable({
  providedIn: 'root'
})
export class PropertyService {
  private apiUrl = 'http://localhost:8000/api/v1/properties';
  private recUrl = 'http://localhost:8000/api/v1/recommendations';

  properties = signal<Property[]>([]);
  comparedProperties = signal<Property[]>([]);
  savedProperties = signal<Property[]>([]);
  selectedProperty = signal<Property | null>(null);

  // Comprehensive multi-city housing dataset across ALL categories for Mohali, Manipal, Delhi, Mumbai, Bangalore
  private mockProperties: Property[] = [
    // --- MOHALI (PUNJAB) LOCATIONS ---
    {
      id: 6,
      title: 'Mohali Executive 1BHK Student Flat (Minimal Price)',
      description: 'Modern 1BHK executive student flat near Chandigarh University & Mohali Knowledge Park. Fully furnished with modular kitchen, AC, high-speed WiFi & balcony.',
      property_type: 'FLAT',
      gender_policy: 'ANY',
      furnishing: 'FULLY',
      address: 'Sector 70, Mohali, Chandigarh Tri-City, Punjab (160071)',
      distance_to_university_km: 0.8,
      latitude: 30.7046,
      longitude: 76.7179,
      rent_per_month: 7200,
      security_deposit: 5000,
      food_included: false,
      ac_available: true,
      wifi_available: true,
      laundry_available: true,
      parking_available: true,
      available_beds: 2,
      total_beds: 2,
      status: 'APPROVED',
      is_featured: true,
      rating_avg: 4.9,
      reviews_count: 36,
      owner: { id: 2, username: 'owner', email: 'owner@staynest.com', role: 'OWNER', first_name: 'Rajesh', last_name: 'Sharma', is_verified: true },
      university_details: { id: 5, name: 'Chandigarh University (Mohali)', short_name: 'CU Mohali', city_name: 'Mohali', state_name: 'Punjab', latitude: 30.7046, longitude: 76.7179, logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=150' },
      media: [
        { id: 601, media_type: 'IMAGE', url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800', is_primary: true },
        { id: 602, media_type: 'TOUR360', url: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=1200' }
      ],
      ai_match: { match_score: 97, reasons: ['Minimal Price Flat ₹7,200/mo in Mohali', 'Fully Furnished 1BHK with AC & WiFi'] }
    },
    {
      id: 7,
      title: 'Mohali Scholars Co-Living PG (Sector 67)',
      description: 'Premium student PG in Mohali Sector 67 with 3 daily meals, fiber internet, bi-weekly housekeeping, and 24/7 security near Mohali Tech City.',
      property_type: 'PG',
      gender_policy: 'BOYS',
      furnishing: 'FULLY',
      address: 'Sector 67, near IISER & CU Campus, Mohali, Punjab',
      distance_to_university_km: 0.5,
      latitude: 30.6950,
      longitude: 76.7300,
      rent_per_month: 8500,
      security_deposit: 6000,
      food_included: true,
      ac_available: true,
      wifi_available: true,
      laundry_available: true,
      parking_available: true,
      available_beds: 4,
      total_beds: 8,
      status: 'APPROVED',
      is_featured: true,
      rating_avg: 4.8,
      reviews_count: 22,
      owner: { id: 2, username: 'owner', email: 'owner@staynest.com', role: 'OWNER', first_name: 'Rajesh', last_name: 'Sharma', is_verified: true },
      university_details: { id: 5, name: 'Chandigarh University (Mohali)', short_name: 'CU Mohali', city_name: 'Mohali', state_name: 'Punjab', latitude: 30.7046, longitude: 76.7179, logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=150' },
      media: [{ id: 701, media_type: 'IMAGE', url: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800', is_primary: true }],
      ai_match: { match_score: 95, reasons: ['Verified Mohali PG with 3 Meals', '0.5 km to Campus'] }
    },
    {
      id: 8,
      title: 'Mohali University Girls Hostel (Sector 71)',
      description: 'Ultra-secure female hostel in Mohali featuring biometric entry, CCTV surveillance, attached bath, study tables, and daily food service.',
      property_type: 'HOSTEL',
      gender_policy: 'GIRLS',
      furnishing: 'FULLY',
      address: 'Sector 71, near Fortis & Mohali Market, Mohali, Punjab',
      distance_to_university_km: 0.6,
      latitude: 30.7100,
      longitude: 76.7100,
      rent_per_month: 9000,
      security_deposit: 7000,
      food_included: true,
      ac_available: true,
      wifi_available: true,
      laundry_available: true,
      parking_available: false,
      available_beds: 3,
      total_beds: 12,
      status: 'APPROVED',
      is_featured: true,
      rating_avg: 4.9,
      reviews_count: 30,
      owner: { id: 2, username: 'owner', email: 'owner@staynest.com', role: 'OWNER', first_name: 'Rajesh', last_name: 'Sharma', is_verified: true },
      university_details: { id: 5, name: 'Chandigarh University (Mohali)', short_name: 'CU Mohali', city_name: 'Mohali', state_name: 'Punjab', latitude: 30.7046, longitude: 76.7179, logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=150' },
      media: [{ id: 801, media_type: 'IMAGE', url: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800', is_primary: true }],
      ai_match: { match_score: 96, reasons: ['Girls Secure Hostel in Mohali', 'Includes Food & WiFi'] }
    },

    // --- MANIPAL (KARNATAKA) LOCATIONS ---
    {
      id: 1,
      title: 'The CyberLiving Neo PG - Luxury Suite near MIT',
      description: 'Futuristic student co-living residency equipped with keyless entry, high-speed fiber internet, and customized nutritional meal plans. 600m from MIT Main Gate.',
      property_type: 'PG',
      gender_policy: 'BOYS',
      furnishing: 'FULLY',
      address: 'Plot 42, End Point Road, near MIT Gate 2, Manipal, Karnataka',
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
      owner: { id: 2, username: 'owner', email: 'owner@staynest.com', role: 'OWNER', first_name: 'Rajesh', last_name: 'Sharma', is_verified: true },
      university_details: { id: 1, name: 'Manipal Institute of Technology (MAHE)', short_name: 'MIT Manipal', city_name: 'Manipal', state_name: 'Karnataka', latitude: 13.3525, longitude: 74.7928, logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=150' },
      media: [
        { id: 101, media_type: 'IMAGE', url: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800', is_primary: true },
        { id: 102, media_type: 'IMAGE', url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800' },
        { id: 103, media_type: 'TOUR360', url: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=1200' }
      ],
      ai_match: { match_score: 98, reasons: ['Fits budget under ₹15,000/mo', 'Only 0.6 km from MIT Manipal'] }
    },
    {
      id: 2,
      title: 'Vanguard Girls Residency - Smart Security & Cafe',
      description: 'Ultra-secure female student housing featuring biometric access control, 24/7 guard staff, private balconies, and in-house coffee lounge.',
      property_type: 'HOSTEL',
      gender_policy: 'GIRLS',
      furnishing: 'FULLY',
      address: '12 Vidyaratna Nagar, Opposite MIT Library, Manipal, Karnataka',
      distance_to_university_km: 0.4,
      latitude: 13.3520,
      longitude: 74.7930,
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
      owner: { id: 2, username: 'owner', email: 'owner@staynest.com', role: 'OWNER', first_name: 'Rajesh', last_name: 'Sharma', is_verified: true },
      university_details: { id: 1, name: 'Manipal Institute of Technology (MAHE)', short_name: 'MIT Manipal', city_name: 'Manipal', state_name: 'Karnataka', latitude: 13.3525, longitude: 74.7928, logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=150' },
      media: [
        { id: 201, media_type: 'IMAGE', url: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800', is_primary: true },
        { id: 202, media_type: 'TOUR360', url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200' }
      ],
      ai_match: { match_score: 94, reasons: ['Female-only ultra secure hostel', '0.4 km to MIT Library'] }
    },
    {
      id: 10,
      title: 'Manipal Student Haven 1BHK Studio Flat',
      description: 'Cozy 1BHK flat in Manipal near MAHE Edu building. Fully equipped kitchen, power backup, attached bathroom & WiFi.',
      property_type: 'FLAT',
      gender_policy: 'ANY',
      furnishing: 'FULLY',
      address: 'Tiger Circle, near MAHE, Manipal, Karnataka (576104)',
      distance_to_university_km: 0.7,
      latitude: 13.3525,
      longitude: 74.7928,
      rent_per_month: 7800,
      security_deposit: 5000,
      food_included: false,
      ac_available: true,
      wifi_available: true,
      laundry_available: true,
      parking_available: true,
      available_beds: 2,
      total_beds: 2,
      status: 'APPROVED',
      is_featured: true,
      rating_avg: 4.7,
      reviews_count: 14,
      owner: { id: 2, username: 'owner', email: 'owner@staynest.com', role: 'OWNER', first_name: 'Rajesh', last_name: 'Sharma', is_verified: true },
      university_details: { id: 1, name: 'Manipal Institute of Technology (MAHE)', short_name: 'MIT Manipal', city_name: 'Manipal', state_name: 'Karnataka', latitude: 13.3525, longitude: 74.7928, logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=150' },
      media: [{ id: 1001, media_type: 'IMAGE', url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800', is_primary: true }],
      ai_match: { match_score: 96, reasons: ['Minimal Price Studio in Manipal', '700m to MAHE'] }
    },

    // --- DELHI (DU NORTH CAMPUS) LOCATIONS ---
    {
      id: 4,
      title: 'Minimal Budget 1BHK Student Flat (DU North Campus)',
      description: 'Compact & highly affordable 1BHK independent flat for students. Includes kitchen counter, study balcony, fiber internet, low maintenance fees.',
      property_type: 'FLAT',
      gender_policy: 'ANY',
      furnishing: 'SEMI',
      address: 'Laxmi Nagar, near DU North Campus Gate 4, New Delhi',
      distance_to_university_km: 0.9,
      latitude: 28.6904,
      longitude: 77.2066,
      rent_per_month: 6500,
      security_deposit: 5000,
      food_included: false,
      ac_available: false,
      wifi_available: true,
      laundry_available: false,
      parking_available: true,
      available_beds: 2,
      total_beds: 2,
      status: 'APPROVED',
      is_featured: true,
      rating_avg: 4.6,
      reviews_count: 31,
      owner: { id: 2, username: 'owner', email: 'owner@staynest.com', role: 'OWNER', first_name: 'Rajesh', last_name: 'Sharma', is_verified: true },
      university_details: { id: 2, name: 'Delhi University North Campus', short_name: 'DU North Campus', city_name: 'Delhi', state_name: 'Delhi', latitude: 28.6904, longitude: 77.2066, logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=150' },
      media: [{ id: 401, media_type: 'IMAGE', url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800', is_primary: true }],
      ai_match: { match_score: 96, reasons: ['Minimal Budget under ₹7,000/mo', '0.9 km from campus'] }
    },
    {
      id: 9,
      title: 'Scholars Hub North Campus PG (DU)',
      description: 'Popular student hostel & PG in Hudson Lane near Hansraj & Hindu College. Includes AC, 3 meal service, library access, and high-speed WiFi.',
      property_type: 'PG',
      gender_policy: 'BOYS',
      furnishing: 'FULLY',
      address: 'Hudson Lane, Kingsway Camp, New Delhi',
      distance_to_university_km: 0.8,
      latitude: 28.6900,
      longitude: 77.2100,
      rent_per_month: 9500,
      security_deposit: 5000,
      food_included: true,
      ac_available: true,
      wifi_available: true,
      laundry_available: false,
      parking_available: false,
      available_beds: 5,
      total_beds: 10,
      status: 'APPROVED',
      is_featured: true,
      rating_avg: 4.6,
      reviews_count: 32,
      owner: { id: 2, username: 'owner', email: 'owner@staynest.com', role: 'OWNER', first_name: 'Rajesh', last_name: 'Sharma', is_verified: true },
      university_details: { id: 2, name: 'Delhi University North Campus', short_name: 'DU North Campus', city_name: 'Delhi', state_name: 'Delhi', latitude: 28.6904, longitude: 77.2066, logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=150' },
      media: [{ id: 901, media_type: 'IMAGE', url: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800', is_primary: true }],
      ai_match: { match_score: 97, reasons: ['0.8 km to DU North Campus', 'Includes 3 meals & AC'] }
    },
    {
      id: 11,
      title: 'DU North Campus Girls Student Hostel',
      description: 'Secure female student hostel in Vijay Nagar near Miranda House & SRCC. Includes meals, CCTV surveillance, laundry & WiFi.',
      property_type: 'HOSTEL',
      gender_policy: 'GIRLS',
      furnishing: 'FULLY',
      address: 'Vijay Nagar, Near North Campus, New Delhi',
      distance_to_university_km: 0.5,
      latitude: 28.6910,
      longitude: 77.2050,
      rent_per_month: 10500,
      security_deposit: 8000,
      food_included: true,
      ac_available: true,
      wifi_available: true,
      laundry_available: true,
      parking_available: false,
      available_beds: 4,
      total_beds: 16,
      status: 'APPROVED',
      is_featured: true,
      rating_avg: 4.8,
      reviews_count: 27,
      owner: { id: 2, username: 'owner', email: 'owner@staynest.com', role: 'OWNER', first_name: 'Rajesh', last_name: 'Sharma', is_verified: true },
      university_details: { id: 2, name: 'Delhi University North Campus', short_name: 'DU North Campus', city_name: 'Delhi', state_name: 'Delhi', latitude: 28.6904, longitude: 77.2066, logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=150' },
      media: [{ id: 1101, media_type: 'IMAGE', url: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800', is_primary: true }],
      ai_match: { match_score: 98, reasons: ['Girls Secure Hostel near DU', '500m to Campus'] }
    },

    // --- BANGALORE (IISC / MATHIKERE) LOCATIONS ---
    {
      id: 5,
      title: 'Green Campus 2BHK Shared Student Flat (IISc Bangalore)',
      description: 'Shared 2BHK flat designed for 4 budget-conscious students. Minimal monthly cost per head, independent kitchen, attached bathroom.',
      property_type: 'FLAT',
      gender_policy: 'ANY',
      furnishing: 'SEMI',
      address: 'Mathikere Main Road, near IISc Gate 2, Bangalore, Karnataka',
      distance_to_university_km: 0.7,
      latitude: 13.0183,
      longitude: 77.5684,
      rent_per_month: 4800,
      security_deposit: 4000,
      food_included: false,
      ac_available: false,
      wifi_available: true,
      laundry_available: true,
      parking_available: true,
      available_beds: 4,
      total_beds: 4,
      status: 'APPROVED',
      is_featured: true,
      rating_avg: 4.7,
      reviews_count: 28,
      owner: { id: 2, username: 'owner', email: 'owner@staynest.com', role: 'OWNER', first_name: 'Rajesh', last_name: 'Sharma', is_verified: true },
      university_details: { id: 4, name: 'IISc Bangalore', short_name: 'IISc', city_name: 'Bangalore', state_name: 'Karnataka', latitude: 13.0183, longitude: 77.5684, logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=150' },
      media: [{ id: 501, media_type: 'IMAGE', url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800', is_primary: true }],
      ai_match: { match_score: 95, reasons: ['Lowest Price Flat ₹4,800/mo', '0.7 km to IISc'] }
    },
    {
      id: 12,
      title: 'Bangalore Tech Scholars Co-Living PG (Mathikere)',
      description: 'Modern student PG with 3 meal buffet, fast fiber internet, gaming zone & study space near IISc Bangalore campus.',
      property_type: 'PG',
      gender_policy: 'BOYS',
      furnishing: 'FULLY',
      address: 'Mathikere, near IISc Gate 3, Bangalore, Karnataka',
      distance_to_university_km: 0.4,
      latitude: 13.0180,
      longitude: 77.5680,
      rent_per_month: 9000,
      security_deposit: 6000,
      food_included: true,
      ac_available: true,
      wifi_available: true,
      laundry_available: true,
      parking_available: true,
      available_beds: 3,
      total_beds: 6,
      status: 'APPROVED',
      is_featured: true,
      rating_avg: 4.8,
      reviews_count: 18,
      owner: { id: 2, username: 'owner', email: 'owner@staynest.com', role: 'OWNER', first_name: 'Rajesh', last_name: 'Sharma', is_verified: true },
      university_details: { id: 4, name: 'IISc Bangalore', short_name: 'IISc', city_name: 'Bangalore', state_name: 'Karnataka', latitude: 13.0183, longitude: 77.5684, logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=150' },
      media: [{ id: 1201, media_type: 'IMAGE', url: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800', is_primary: true }],
      ai_match: { match_score: 96, reasons: ['Verified Bangalore PG with Food', '400m to IISc'] }
    },

    // --- MUMBAI (POWAI / IIT BOMBAY) LOCATIONS ---
    {
      id: 3,
      title: 'Skyline Modern 2BHK Student Flat (Powai Lake View)',
      description: 'Spacious 2BHK flat ideal for 4 sharing students. High-rise floor with lake view, modular kitchen, washing machine, study desk. 1.1 km to IIT Bombay.',
      property_type: 'FLAT',
      gender_policy: 'ANY',
      furnishing: 'FULLY',
      address: 'Hiranandani Gardens, Powai, Mumbai, Maharashtra',
      distance_to_university_km: 1.1,
      latitude: 19.1334,
      longitude: 72.9133,
      rent_per_month: 11500,
      security_deposit: 15000,
      food_included: false,
      ac_available: true,
      wifi_available: true,
      laundry_available: true,
      parking_available: true,
      available_beds: 4,
      total_beds: 4,
      status: 'APPROVED',
      is_featured: true,
      rating_avg: 4.7,
      reviews_count: 15,
      owner: { id: 2, username: 'owner', email: 'owner@staynest.com', role: 'OWNER', first_name: 'Rajesh', last_name: 'Sharma', is_verified: true },
      university_details: { id: 3, name: 'IIT Bombay (Powai)', short_name: 'IIT Bombay', city_name: 'Mumbai', state_name: 'Maharashtra', latitude: 19.1334, longitude: 72.9133, logo: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=150' },
      media: [{ id: 301, media_type: 'IMAGE', url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800', is_primary: true }],
      ai_match: { match_score: 89, reasons: ['Ideal for 4-person flat sharing', 'Near IIT Bombay Lake area'] }
    },
    {
      id: 13,
      title: 'Powai Student Co-Living PG near IIT Gate',
      description: 'Top-rated student PG in Powai near IIT Bombay Main Gate. Food served 3 times daily, daily laundry, fast internet & air conditioning.',
      property_type: 'PG',
      gender_policy: 'BOYS',
      furnishing: 'FULLY',
      address: 'Main Gate Road, Powai, Mumbai, Maharashtra',
      distance_to_university_km: 0.5,
      latitude: 19.1330,
      longitude: 72.9130,
      rent_per_month: 12500,
      security_deposit: 10000,
      food_included: true,
      ac_available: true,
      wifi_available: true,
      laundry_available: true,
      parking_available: false,
      available_beds: 3,
      total_beds: 6,
      status: 'APPROVED',
      is_featured: true,
      rating_avg: 4.9,
      reviews_count: 21,
      owner: { id: 2, username: 'owner', email: 'owner@staynest.com', role: 'OWNER', first_name: 'Rajesh', last_name: 'Sharma', is_verified: true },
      university_details: { id: 3, name: 'IIT Bombay (Powai)', short_name: 'IIT Bombay', city_name: 'Mumbai', state_name: 'Maharashtra', latitude: 19.1334, longitude: 72.9133, logo: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=150' },
      media: [{ id: 1301, media_type: 'IMAGE', url: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800', is_primary: true }],
      ai_match: { match_score: 97, reasons: ['500m to IIT Bombay Gate', 'Includes 3 Meals & AC'] }
    }
  ];

  constructor(private http: HttpClient) {
    this.properties.set(this.mockProperties);
  }

  getProperties(filters?: any): Observable<Property[]> {
    return this.http.get<Property[]>(this.apiUrl, { params: filters }).pipe(
      tap((res: Property[]) => this.properties.set(res)),
      catchError(() => of(this.mockProperties))
    );
  }

  getPropertyById(id: number): Observable<Property> {
    return this.http.get<Property>(`${this.apiUrl}/${id}/`).pipe(
      catchError(() => {
        const found = this.mockProperties.find(p => p.id === id) || this.mockProperties[0];
        return of(found);
      })
    );
  }

  getAIMatches(preferences: any): Observable<Property[]> {
    return this.http.post<Property[]>(`${this.recUrl}/matches/`, preferences).pipe(
      tap((res: Property[]) => this.properties.set(res)),
      catchError(() => of(this.mockProperties))
    );
  }

  toggleCompare(prop: Property) {
    const list = [...this.comparedProperties()];
    const index = list.findIndex(p => p.id === prop.id);
    if (index >= 0) {
      list.splice(index, 1);
    } else if (list.length < 3) {
      list.push(prop);
    }
    this.comparedProperties.set(list);
  }

  toggleFavorite(prop: Property) {
    const list = [...this.savedProperties()];
    const index = list.findIndex(p => p.id === prop.id);
    if (index >= 0) {
      list.splice(index, 1);
    } else {
      list.push(prop);
    }
    this.savedProperties.set(list);
  }

  addProperty(newProp: any): Observable<Property> {
    return this.http.post<Property>(this.apiUrl, newProp).pipe(
      catchError(() => {
        const created: Property = {
          ...newProp,
          id: Date.now(),
          status: 'APPROVED',
          rating_avg: 5.0,
          reviews_count: 1,
          owner: { id: 2, username: 'owner', email: 'owner@staynest.com', role: 'OWNER' },
          media: [{ id: 99, media_type: 'IMAGE', url: newProp.image_url || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800', is_primary: true }]
        };
        const current = [created, ...this.properties()];
        this.properties.set(current);
        return of(created);
      })
    );
  }
}
