export type UserRole = 'STUDENT' | 'OWNER' | 'ADMIN';

export interface User {
  id: number;
  username: string;
  email: string;
  first_name?: string;
  last_name?: string;
  role: UserRole;
  phone?: string;
  bio?: string;
  avatar?: string;
  is_verified?: boolean;
}

export interface University {
  id: number;
  name: string;
  short_name: string;
  city_name: string;
  state_name: string;
  latitude: number;
  longitude: number;
  logo: string;
}

export interface City {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  universities?: University[];
}

export interface Amenity {
  id: number;
  name: string;
  icon: string;
  category: string;
}

export interface PropertyMedia {
  id: number;
  media_type: 'IMAGE' | 'VIDEO' | 'TOUR360';
  url: string;
  caption?: string;
  is_primary?: boolean;
}

export interface Property {
  id: number;
  title: string;
  description: string;
  property_type: 'PG' | 'HOSTEL' | 'FLAT' | 'SHARED';
  gender_policy: 'BOYS' | 'GIRLS' | 'ANY';
  furnishing: 'FULLY' | 'SEMI' | 'UNFURNISHED';
  address: string;
  distance_to_university_km: number;
  latitude: number;
  longitude: number;
  rent_per_month: number;
  security_deposit: number;
  food_included: boolean;
  ac_available: boolean;
  wifi_available: boolean;
  laundry_available: boolean;
  parking_available: boolean;
  available_beds: number;
  total_beds: number;
  status: 'DRAFT' | 'PENDING' | 'APPROVED' | 'REJECTED';
  is_featured: boolean;
  rating_avg: number;
  reviews_count: number;
  owner: User;
  university_details?: University;
  city_details?: City;
  media?: PropertyMedia[];
  amenities?: Amenity[];
  is_favorited?: boolean;
  ai_match?: {
    match_score: number;
    reasons: string[];
  };
}

export interface Booking {
  id: number;
  student: number;
  student_details?: User;
  property: number;
  property_details?: Property;
  move_in_date: string;
  duration_months: number;
  total_amount: number;
  deposit_amount: number;
  status: 'REQUESTED' | 'APPROVED' | 'REJECTED' | 'PAID' | 'CONFIRMED' | 'CANCELLED';
  created_at: string;
}

export interface VisitSchedule {
  id: number;
  student: number;
  student_details?: User;
  property: number;
  property_details?: Property;
  scheduled_date: string;
  preferred_time_slot: string;
  status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
  notes?: string;
}

export interface Message {
  id: number;
  sender_name: string;
  sender_avatar?: string;
  content: string;
  timestamp: string;
  is_read?: boolean;
}

export interface ChatRoom {
  id: number;
  student_details: User;
  owner_details: User;
  property_details: Property;
  last_message?: Message;
}

export interface Review {
  id: number;
  student_name: string;
  student_avatar?: string;
  rating: number;
  cleanliness_rating: number;
  amenities_rating: number;
  location_rating: number;
  landlord_rating: number;
  comment: string;
  created_at: string;
}
