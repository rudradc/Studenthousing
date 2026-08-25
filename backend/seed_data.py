import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'staynest.settings')
django.setup()

from accounts.models import User, UserProfile, KYCVerification
from locations.models import Country, State, City, University
from properties.models import Property, PropertyMedia, Amenity
from reviews.models import Review
from bookings.models import VisitSchedule, Booking

def seed_database():
    print("Starting database seeding for StayNest...")

    # 1. Create Default Users
    student_user, _ = User.objects.get_or_create(
        username='student',
        defaults={
            'email': 'student@staynest.com',
            'role': 'STUDENT',
            'first_name': 'Alex',
            'last_name': 'Chen',
            'phone': '+91 98765 43210',
            'avatar': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300'
        }
    )
    student_user.set_password('student123')
    student_user.save()
    UserProfile.objects.get_or_create(user=student_user, defaults={
        'university_name': 'MIT Manipal (MAHE)',
        'budget_min': 8000,
        'budget_max': 18000,
        'preferred_room_type': 'PG',
        'preferred_amenities': ['WiFi', 'AC', 'Food']
    })

    owner_user, _ = User.objects.get_or_create(
        username='owner',
        defaults={
            'email': 'owner@staynest.com',
            'role': 'OWNER',
            'first_name': 'Rajesh',
            'last_name': 'Sharma',
            'phone': '+91 98111 22233',
            'is_verified': True,
            'avatar': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300'
        }
    )
    owner_user.set_password('owner123')
    owner_user.save()
    KYCVerification.objects.get_or_create(owner=owner_user, defaults={
        'id_type': 'Aadhaar Card',
        'document_number': '1234-5678-9012',
        'status': 'APPROVED'
    })

    admin_user, _ = User.objects.get_or_create(
        username='admin',
        defaults={
            'email': 'admin@staynest.com',
            'role': 'ADMIN',
            'first_name': 'Sarah',
            'last_name': 'Vance',
            'is_superuser': True,
            'is_staff': True,
            'avatar': 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300'
        }
    )
    admin_user.set_password('admin123')
    admin_user.save()

    # 2. Locations
    india, _ = Country.objects.get_or_create(name='India', code='IN')
    karnataka, _ = State.objects.get_or_create(country=india, name='Karnataka')
    delhi_state, _ = State.objects.get_or_create(country=india, name='Delhi NCR')
    maharashtra, _ = State.objects.get_or_create(country=india, name='Maharashtra')
    punjab, _ = State.objects.get_or_create(country=india, name='Punjab')

    manipal_city, _ = City.objects.get_or_create(state=karnataka, name='Manipal', defaults={'latitude': 13.3525, 'longitude': 74.7928})
    bangalore_city, _ = City.objects.get_or_create(state=karnataka, name='Bangalore', defaults={'latitude': 13.0183, 'longitude': 77.5684})
    delhi_city, _ = City.objects.get_or_create(state=delhi_state, name='New Delhi', defaults={'latitude': 28.6904, 'longitude': 77.2066})
    mumbai_city, _ = City.objects.get_or_create(state=maharashtra, name='Mumbai', defaults={'latitude': 19.1334, 'longitude': 72.9133})
    mohali_city, _ = City.objects.get_or_create(state=punjab, name='Mohali', defaults={'latitude': 30.7046, 'longitude': 76.7179})

    mit_manipal, _ = University.objects.get_or_create(
        city=manipal_city,
        name='Manipal Institute of Technology (MAHE)',
        defaults={
            'short_name': 'MIT Manipal',
            'latitude': 13.3525,
            'longitude': 74.7928,
            'logo': 'https://images.unsplash.com/photo-1562774053-701939374585?w=150'
        }
    )

    du_university, _ = University.objects.get_or_create(
        city=delhi_city,
        name='Delhi University (North Campus)',
        defaults={
            'short_name': 'DU North',
            'latitude': 28.6904,
            'longitude': 77.2066,
            'logo': 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=150'
        }
    )

    iit_bombay, _ = University.objects.get_or_create(
        city=mumbai_city,
        name='IIT Bombay (Powai)',
        defaults={
            'short_name': 'IIT Bombay',
            'latitude': 19.1334,
            'longitude': 72.9133,
            'logo': 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=150'
        }
    )

    iisc_bangalore, _ = University.objects.get_or_create(
        city=bangalore_city,
        name='IISc Bangalore',
        defaults={
            'short_name': 'IISc',
            'latitude': 13.0183,
            'longitude': 77.5684,
            'logo': 'https://images.unsplash.com/photo-1562774053-701939374585?w=150'
        }
    )

    cu_mohali, _ = University.objects.get_or_create(
        city=mohali_city,
        name='Chandigarh University (Mohali)',
        defaults={
            'short_name': 'CU Mohali',
            'latitude': 30.7046,
            'longitude': 76.7179,
            'logo': 'https://images.unsplash.com/photo-1562774053-701939374585?w=150'
        }
    )

    # 3. Amenities
    amenities_data = [
        ('High-Speed WiFi (300Mbps)', 'wifi', 'BASIC'),
        ('Dual Inverter AC', 'wind', 'COMFORT'),
        ('3 Meals Daily (Buffet)', 'utensils', 'FOOD'),
        ('Daily Housekeeping & Laundry', 'shirt', 'UTILITY'),
        ('24/7 Biometric Security & CCTV', 'shield-check', 'SAFETY'),
        ('100% Power Backup', 'zap', 'UTILITY'),
        ('Fitness Gym & Yoga Room', 'dumbell', 'COMFORT'),
        ('PlayStation Gaming Hub', 'gamepad-2', 'COMFORT'),
        ('Study & Coworking Pods', 'book-open', 'UTILITY'),
    ]
    amenity_objs = []
    for name, icon, cat in amenities_data:
        a, _ = Amenity.objects.get_or_create(name=name, defaults={'icon': icon, 'category': cat})
        amenity_objs.append(a)

    # 4. Properties
    properties_list = [
        # --- MOHALI ---
        {
            'title': 'Mohali Executive 1BHK Student Flat (Minimal Price)',
            'description': 'Modern 1BHK executive student flat near Chandigarh University & Mohali Knowledge Park. Fully furnished with modular kitchen, AC, high-speed WiFi & balcony.',
            'property_type': 'FLAT',
            'gender_policy': 'ANY',
            'furnishing': 'FULLY',
            'address': 'Sector 70, Mohali, Chandigarh Tri-City, Punjab (160071)',
            'city': mohali_city,
            'university': cu_mohali,
            'distance_to_university_km': 0.8,
            'rent_per_month': 7200,
            'security_deposit': 5000,
            'food_included': False,
            'ac_available': True,
            'wifi_available': True,
            'laundry_available': True,
            'parking_available': True,
            'available_beds': 2,
            'total_beds': 2,
            'rating_avg': 4.9,
            'reviews_count': 36,
            'is_featured': True,
            'images': ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800'],
            'tour360': 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=1200'
        },
        {
            'title': 'Mohali Scholars Co-Living PG (Sector 67)',
            'description': 'Premium student PG in Mohali Sector 67 with 3 daily meals, fiber internet, bi-weekly housekeeping, and 24/7 security near Mohali Tech City.',
            'property_type': 'PG',
            'gender_policy': 'BOYS',
            'furnishing': 'FULLY',
            'address': 'Sector 67, near IISER & CU Campus, Mohali, Punjab',
            'city': mohali_city,
            'university': cu_mohali,
            'distance_to_university_km': 0.5,
            'rent_per_month': 8500,
            'security_deposit': 6000,
            'food_included': True,
            'ac_available': True,
            'wifi_available': True,
            'laundry_available': True,
            'parking_available': True,
            'available_beds': 4,
            'total_beds': 8,
            'rating_avg': 4.8,
            'reviews_count': 22,
            'is_featured': True,
            'images': ['https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800'],
            'tour360': 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1200'
        },
        {
            'title': 'Mohali University Girls Hostel (Sector 71)',
            'description': 'Ultra-secure female hostel in Mohali featuring biometric entry, CCTV surveillance, attached bath, study tables, and daily food service.',
            'property_type': 'HOSTEL',
            'gender_policy': 'GIRLS',
            'furnishing': 'FULLY',
            'address': 'Sector 71, near Fortis & Mohali Market, Mohali, Punjab',
            'city': mohali_city,
            'university': cu_mohali,
            'distance_to_university_km': 0.6,
            'rent_per_month': 9000,
            'security_deposit': 7000,
            'food_included': True,
            'ac_available': True,
            'wifi_available': True,
            'laundry_available': True,
            'parking_available': False,
            'available_beds': 3,
            'total_beds': 12,
            'rating_avg': 4.9,
            'reviews_count': 30,
            'is_featured': True,
            'images': ['https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800'],
            'tour360': 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=1200'
        },

        # --- MANIPAL ---
        {
            'title': 'The CyberLiving Neo PG - Luxury Suite near MIT',
            'description': 'Futuristic student co-living residency equipped with smart keyless entry, ergonomic study tables, high-speed fiber internet, and customized nutritional meal plans. Located 600m from MIT Main Gate.',
            'property_type': 'PG',
            'gender_policy': 'BOYS',
            'furnishing': 'FULLY',
            'address': 'Plot 42, End Point Road, near MIT Gate 2, Manipal',
            'city': manipal_city,
            'university': mit_manipal,
            'distance_to_university_km': 0.6,
            'rent_per_month': 14500,
            'security_deposit': 10000,
            'food_included': True,
            'ac_available': True,
            'wifi_available': True,
            'laundry_available': True,
            'parking_available': True,
            'available_beds': 3,
            'total_beds': 6,
            'rating_avg': 4.9,
            'reviews_count': 24,
            'is_featured': True,
            'images': [
                'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800',
                'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800'
            ],
            'tour360': 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=1200'
        },
        {
            'title': 'Vanguard Girls Residency - Smart Security & Cafe',
            'description': 'Ultra-secure, premium female student housing featuring biometric access control, 24/7 female guard staff, attached private balconies, and an in-house rooftop organic coffee lounge.',
            'property_type': 'HOSTEL',
            'gender_policy': 'GIRLS',
            'furnishing': 'FULLY',
            'address': '12 Vidyaratna Nagar, Opposite MIT Library, Manipal',
            'city': manipal_city,
            'university': mit_manipal,
            'distance_to_university_km': 0.4,
            'rent_per_month': 16000,
            'security_deposit': 12000,
            'food_included': True,
            'ac_available': True,
            'wifi_available': True,
            'laundry_available': True,
            'parking_available': False,
            'available_beds': 2,
            'total_beds': 8,
            'rating_avg': 4.8,
            'reviews_count': 19,
            'is_featured': True,
            'images': ['https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800'],
            'tour360': 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200'
        },
        {
            'title': 'Manipal Student Haven 1BHK Studio Flat',
            'description': 'Cozy 1BHK flat in Manipal near MAHE Edu building. Fully equipped kitchen, power backup, attached bathroom & WiFi.',
            'property_type': 'FLAT',
            'gender_policy': 'ANY',
            'furnishing': 'FULLY',
            'address': 'Tiger Circle, near MAHE, Manipal, Karnataka (576104)',
            'city': manipal_city,
            'university': mit_manipal,
            'distance_to_university_km': 0.7,
            'rent_per_month': 7800,
            'security_deposit': 5000,
            'food_included': False,
            'ac_available': True,
            'wifi_available': True,
            'laundry_available': True,
            'parking_available': True,
            'available_beds': 2,
            'total_beds': 2,
            'rating_avg': 4.7,
            'reviews_count': 14,
            'is_featured': True,
            'images': ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800'],
            'tour360': 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200'
        },

        # --- DELHI ---
        {
            'title': 'Minimal Budget 1BHK Student Flat (DU North Campus)',
            'description': 'Compact & highly affordable 1BHK independent flat for students. Includes kitchen counter, study balcony, fiber internet, low maintenance fees.',
            'property_type': 'FLAT',
            'gender_policy': 'ANY',
            'furnishing': 'SEMI',
            'address': 'Laxmi Nagar, near DU North Campus Gate 4, New Delhi',
            'city': delhi_city,
            'university': du_university,
            'distance_to_university_km': 0.9,
            'rent_per_month': 6500,
            'security_deposit': 5000,
            'food_included': False,
            'ac_available': False,
            'wifi_available': True,
            'laundry_available': False,
            'parking_available': True,
            'available_beds': 2,
            'total_beds': 2,
            'rating_avg': 4.6,
            'reviews_count': 31,
            'is_featured': True,
            'images': ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800'],
            'tour360': 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200'
        },
        {
            'title': 'Scholars Hub North Campus PG (DU)',
            'description': 'Affordable & vibrant student accommodation in Hudson Lane. Walking distance to GTB Nagar Metro and DU colleges. Homemade North Indian thali, daily housekeeping included.',
            'property_type': 'PG',
            'gender_policy': 'BOYS',
            'furnishing': 'SEMI',
            'address': 'Hudson Lane, Kingsway Camp, New Delhi',
            'city': delhi_city,
            'university': du_university,
            'distance_to_university_km': 0.8,
            'rent_per_month': 9500,
            'security_deposit': 5000,
            'food_included': True,
            'ac_available': True,
            'wifi_available': True,
            'laundry_available': False,
            'parking_available': False,
            'available_beds': 5,
            'total_beds': 10,
            'rating_avg': 4.6,
            'reviews_count': 32,
            'is_featured': False,
            'images': ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800'],
            'tour360': 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200'
        },
        {
            'title': 'DU North Campus Girls Student Hostel',
            'description': 'Secure female student hostel in Vijay Nagar near Miranda House & SRCC. Includes meals, CCTV surveillance, laundry & WiFi.',
            'property_type': 'HOSTEL',
            'gender_policy': 'GIRLS',
            'furnishing': 'FULLY',
            'address': 'Vijay Nagar, Near North Campus, New Delhi',
            'city': delhi_city,
            'university': du_university,
            'distance_to_university_km': 0.5,
            'rent_per_month': 10500,
            'security_deposit': 8000,
            'food_included': True,
            'ac_available': True,
            'wifi_available': True,
            'laundry_available': True,
            'parking_available': False,
            'available_beds': 4,
            'total_beds': 16,
            'rating_avg': 4.8,
            'reviews_count': 27,
            'is_featured': True,
            'images': ['https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800'],
            'tour360': 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=1200'
        },

        # --- BANGALORE ---
        {
            'title': 'Green Campus 2BHK Shared Student Flat (IISc Bangalore)',
            'description': 'Shared 2BHK flat designed for 4 budget-conscious students. Minimal monthly cost per head, independent kitchen, attached bathroom.',
            'property_type': 'FLAT',
            'gender_policy': 'ANY',
            'furnishing': 'SEMI',
            'address': 'Mathikere Main Road, near IISc Gate 2, Bangalore, Karnataka',
            'city': bangalore_city,
            'university': iisc_bangalore,
            'distance_to_university_km': 0.7,
            'rent_per_month': 4800,
            'security_deposit': 4000,
            'food_included': False,
            'ac_available': False,
            'wifi_available': True,
            'laundry_available': True,
            'parking_available': True,
            'available_beds': 4,
            'total_beds': 4,
            'rating_avg': 4.7,
            'reviews_count': 28,
            'is_featured': True,
            'images': ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'],
            'tour360': 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200'
        },
        {
            'title': 'Bangalore Tech Scholars Co-Living PG (Mathikere)',
            'description': 'Modern student PG with 3 meal buffet, fast fiber internet, gaming zone & study space near IISc Bangalore campus.',
            'property_type': 'PG',
            'gender_policy': 'BOYS',
            'furnishing': 'FULLY',
            'address': 'Mathikere, near IISc Gate 3, Bangalore, Karnataka',
            'city': bangalore_city,
            'university': iisc_bangalore,
            'distance_to_university_km': 0.4,
            'rent_per_month': 9000,
            'security_deposit': 6000,
            'food_included': True,
            'ac_available': True,
            'wifi_available': True,
            'laundry_available': True,
            'parking_available': True,
            'available_beds': 3,
            'total_beds': 6,
            'rating_avg': 4.8,
            'reviews_count': 18,
            'is_featured': True,
            'images': ['https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800'],
            'tour360': 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1200'
        },

        # --- MUMBAI ---
        {
            'title': 'Skyline Modern 2BHK Student Flat (Powai Lake View)',
            'description': 'Spacious 2BHK flat ideal for 4 sharing students. High-rise floor with stunning Powai Lake view, fully modular kitchen, washing machine, and dedicated quiet study rooms. 1.1 km to IIT Bombay gate.',
            'property_type': 'FLAT',
            'gender_policy': 'ANY',
            'furnishing': 'FULLY',
            'address': 'Hiranandani Gardens, Powai, Mumbai, Maharashtra',
            'city': mumbai_city,
            'university': iit_bombay,
            'distance_to_university_km': 1.1,
            'rent_per_month': 11500,
            'security_deposit': 15000,
            'food_included': False,
            'ac_available': True,
            'wifi_available': True,
            'laundry_available': True,
            'parking_available': True,
            'available_beds': 4,
            'total_beds': 4,
            'rating_avg': 4.7,
            'reviews_count': 15,
            'is_featured': True,
            'images': ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800'],
            'tour360': 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200'
        },
        {
            'title': 'Powai Student Co-Living PG near IIT Gate',
            'description': 'Top-rated student PG in Powai near IIT Bombay Main Gate. Food served 3 times daily, daily laundry, fast internet & air conditioning.',
            'property_type': 'PG',
            'gender_policy': 'BOYS',
            'furnishing': 'FULLY',
            'address': 'Main Gate Road, Powai, Mumbai, Maharashtra',
            'city': mumbai_city,
            'university': iit_bombay,
            'distance_to_university_km': 0.5,
            'rent_per_month': 12500,
            'security_deposit': 10000,
            'food_included': True,
            'ac_available': True,
            'wifi_available': True,
            'laundry_available': True,
            'parking_available': False,
            'available_beds': 3,
            'total_beds': 6,
            'rating_avg': 4.9,
            'reviews_count': 21,
            'is_featured': True,
            'images': ['https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800'],
            'tour360': 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1200'
        }
    ]

    for prop_dict in properties_list:
        imgs = prop_dict.pop('images')
        tour_url = prop_dict.pop('tour360')
        
        p, _ = Property.objects.get_or_create(
            title=prop_dict['title'],
            owner=owner_user,
            defaults=prop_dict
        )
        p.amenities.set(amenity_objs)
        
        # Media
        for idx, img in enumerate(imgs):
            PropertyMedia.objects.get_or_create(
                property=p,
                url=img,
                defaults={'media_type': 'IMAGE', 'is_primary': (idx == 0), 'caption': f'Interior View {idx+1}'}
            )
        PropertyMedia.objects.get_or_create(
            property=p,
            url=tour_url,
            defaults={'media_type': 'TOUR360', 'is_primary': False, 'caption': '360° Panorama Room View'}
        )

        # Reviews
        Review.objects.get_or_create(
            property=p,
            student=student_user,
            defaults={
                'rating': 5,
                'cleanliness_rating': 5,
                'amenities_rating': 5,
                'location_rating': 5,
                'landlord_rating': 5,
                'comment': 'Extremely clean, modern amenities and super helpful landlord! High speed wifi works non-stop during exams.',
                'status': 'APPROVED'
            }
        )

    print("Database seeding completed successfully!")

if __name__ == '__main__':
    seed_database()
