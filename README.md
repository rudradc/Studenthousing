# CampusHaven / StayNest — AI Student Housing Marketplace 🏠⚡

**CampusHaven** (StayNest) is a futuristic, full-stack student housing marketplace connecting university students with verified PG, hostel, and flat owners across major university campuses in India (Mohali, Manipal, Delhi, Bangalore, Mumbai).

Featuring AI preference match recommendations, interactive 360° virtual tours, location radar filtering, direct live chat, digital rental agreements, UPI QR payment webhooks, and bento-grid analytics dashboards.

---

## 🌟 Key Features

1. **Multi-City Location Radar**: Instant 1-click filtering across major campus hubs (**Mohali**, **Manipal**, **Delhi**, **Bangalore**, **Mumbai**) or via live GPS geolocation.
2. **360° Spherical Virtual Room Tour**: Interactive rotatable panorama engine with custom hotspots for exploring bedrooms, modular kitchens, and study lounges before visiting.
3. **Verified Landlord Trust Badges**: Verified owner KYC badges, transparent security deposit terms, and rating breakdown to give students confidence when booking remotely.
4. **Interactive Housing Matrix Compare**: Compare up to 3 housing options side-by-side with sticky comparison drawer evaluating rent, deposit, distance to campus, WiFi, AC, and meal inclusion.
5. **Multi-Role Live Switcher**: 1-click test-drive role switcher between **Student**, **Owner**, and **Admin** portals.
6. **Digital Rental Agreement & UPI QR Checkout**: Automated rental contract preview, e-signature hash generation, and mock payment gateway transactions.

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Frontend** | Angular 19+ (Standalone Components, Signals, Reactive Forms) + Tailwind CSS + Plus Jakarta Sans Typography |
| **Backend** | Django 5.x + Django REST Framework + SimpleJWT + DRF Spectacular (OpenAPI 3.0) |
| **Database** | SQLite (Zero-config local dev default) / MySQL 8.0 |
| **Containerization** | Docker + Docker Compose |

---

## 📂 Detailed Folder & Project Structure

```text
studenthousing/
├── README.md                     # Comprehensive project documentation
├── docker-compose.yml            # Multi-container orchestration (Web, Redis, DB)
├── .env.example                  # Environment configuration template
├── .gitignore                    # Git exclusions for node_modules, db, etc.
│
├── backend/                      # Django REST API Backend Workspace
│   ├── manage.py                 # Django CLI tool
│   ├── requirements.txt          # Python dependencies (Django, DRF, JWT, Corsheaders)
│   ├── seed_data.py              # Multi-city database seeder (Users, Properties, Reviews)
│   ├── Dockerfile.backend        # Backend container image build definition
│   ├── db.sqlite3                # SQLite local database instance
│   │
│   ├── staynest/                 # Core Django Configuration Module
│   │   ├── settings.py           # Installed apps, CORS, JWT auth, Database config
│   │   ├── urls.py               # Master API routing table (/api/v1/)
│   │   ├── wsgi.py               # WSGI application entrypoint
│   │   └── asgi.py               # ASGI async channels entrypoint
│   │
│   ├── accounts/                 # User Accounts & Auth Domain App
│   │   ├── models.py             # User (Student/Owner/Admin), UserProfile, KYCVerification
│   │   ├── views.py              # Login, Registration, JWT Refresh & Profile endpoints
│   │   └── serializers.py        # Account serialization schemas
│   │
│   ├── locations/                # Locations & Universities Domain App
│   │   ├── models.py             # Country, State, City, University coordinates
│   │   ├── views.py              # Campus & City lookup endpoints
│   │   └── serializers.py        # Location serialization schemas
│   │
│   ├── properties/               # Property Listings Domain App
│   │   ├── models.py             # Property, PropertyMedia (Image/Tour360), Amenity
│   │   ├── views.py              # Property CRUD, City filter, Search & Radius filter
│   │   └── serializers.py        # Property detail & list serializers
│   │
│   ├── bookings/                 # Visit Schedules & Bookings Domain App
│   │   ├── models.py             # VisitSchedule, Booking, RentalAgreement
│   │   ├── views.py              # Schedule tour, Book residence, Agreement e-Sign
│   │   └── serializers.py        # Booking serialization schemas
│   │
│   ├── chat/                     # Direct Messaging & Chat App
│   │   ├── models.py             # ChatMessage, Conversation
│   │   ├── views.py              # Student-Landlord live messaging endpoints
│   │   └── serializers.py        # Chat message schemas
│   │
│   ├── payments/                 # Payments & Transactions App
│   │   ├── models.py             # PaymentTransaction (UPI/Razorpay/Stripe)
│   │   ├── views.py              # Payment initiation & webhook confirmation
│   │   └── serializers.py        # Payment ledger schemas
│   │
│   ├── reviews/                  # Property Reviews & Ratings App
│   │   ├── models.py             # Review (Cleanliness, Amenities, Location ratings)
│   │   ├── views.py              # Student reviews list & create endpoints
│   │   └── serializers.py        # Review schemas
│   │
│   ├── recommendations/          # AI Preference Matching App
│   │   ├── views.py              # Algorithmic preference match scoring engine
│   │   └── urls.py               # Match API endpoints
│   │
│   ├── analytics/                # Bento Grid Analytics App
│   │   ├── views.py              # Revenue, occupancy rate & moderation metrics
│   │   └── urls.py               # Analytics endpoints
│   │
│   └── fraud/                    # Fraud Detection & Moderation App
│       ├── views.py              # Landlord KYC verification & property fraud flags
│       └── urls.py               # Fraud advisory endpoints
│
└── frontend/                     # Angular 19 Single Page Application (SPA)
    ├── package.json              # Frontend NPM scripts & dependencies
    ├── angular.json              # Angular CLI project configuration
    ├── tsconfig.json             # TypeScript compiler options
    ├── Dockerfile.frontend       # Frontend container build script
    │
    └── src/                      # Source Code
        ├── index.html            # Main HTML document (Plus Jakarta Sans & Tailwind CDN)
        ├── main.ts               # Angular application bootstrapper
        ├── styles.css            # Global CSS design system (Layered surface, buttons, badges)
        │
        └── app/                  # Angular Architecture Modules
            ├── app.component.ts  # Master application layout (Header, Drawer, Footer)
            ├── app.routes.ts     # Client-side router path mappings
            ├── app.config.ts     # Router & HTTP client provider configurations
            │
            ├── core/             # Core Services & Data Models
            │   ├── models/
            │   │   └── staynest.models.ts  # TypeScript interfaces for Property, User, Booking
            │   └── services/
            │       ├── property.service.ts # Housing fetch, signal state, multi-city dataset
            │       ├── auth.service.ts     # User authentication & role switching signal
            │       ├── booking.service.ts  # Booking management service
            │       ├── chat.service.ts     # Live chat service
            │       ├── payment.service.ts  # UPI QR payment simulation service
            │       └── analytics.service.ts# Dashboard metrics service
            │
            ├── shared/           # Reusable UI Components
            │   ├── header/
            │   │   └── header.component.ts # Glassmorphic top navigation bar & brand logo
            │   ├── footer/
            │   │   └── footer.component.ts # Comprehensive footer with campus links
            │   └── compare-drawer/
            │       └── compare-drawer.component.ts # Fixed bottom comparison matrix drawer
            │
            └── features/         # Feature Domain Modules
                ├── properties/
                │   ├── explore/
                │   │   └── explore.component.ts # Redesigned listing page (Search, Filters, Cards, 360° Modal)
                │   └── detail/
                │       └── detail.component.ts  # Property detail view (Gallery, Booking form, Reviews)
                ├── student/
                │   └── dashboard/               # Student portal (Bookings, Chat, QR Payments)
                ├── owner/
                │   └── dashboard/               # Landlord portal (Add Property, Approvals, KYC)
                ├── admin/
                │   └── dashboard/               # Admin advisory portal (Analytics, Moderation queue)
                └── public/
                    └── landing/                 # Landing page module
```

---

## 🚀 Quick Start Guide

### 1. Backend Setup (Django REST API)

```bash
# Navigate to backend folder
cd backend

# Install dependencies
python -m pip install -r requirements.txt

# Run migrations
python manage.py makemigrations accounts locations properties bookings chat payments reviews recommendations analytics fraud
python manage.py migrate

# Seed database with multi-city properties (Mohali, Manipal, Delhi, Bangalore, Mumbai)
python seed_data.py

# Start Django development server
python manage.py runserver 8000
```

- **Backend API**: `http://localhost:8000/`
- **Swagger API Docs**: `http://localhost:8000/api/docs/`

### 2. Frontend Setup (Angular SPA)

```bash
# Navigate to frontend folder
cd frontend

# Install Node dependencies
npm install

# Start Angular development server
npm start
```

- **Frontend Application**: `http://localhost:4200/`
- **Explore Housing Page**: `http://localhost:4200/explore`

---

## 🔑 Default Seed Users & Credentials

| Role | Username | Password | Purpose |
|---|---|---|---|
| **Student** | `student` | `student123` | Explore housing, schedule visits, e-Sign agreements & pay via UPI QR |
| **Owner (Landlord)** | `owner` | `owner123` | List new properties, approve booking requests & manage KYC |
| **Admin** | `admin` | `admin123` | Platform analytics dashboard, fraud advisory & moderation |

---

## 📄 License

This project is licensed under the MIT License — see the project repository for details.

https://studenthousing-ten.vercel.app/
<img width="1917" height="1042" alt="Screenshot 2026-08-25 125145" src="https://github.com/user-attachments/assets/c801ea2c-055a-4b9e-87b6-59bb7c2f08ba" />



