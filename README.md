# NestFinder 🏠

**AI-Powered Real Estate Discovery Platform** — A complete MERN stack hackathon MVP.

NestFinder helps users discover rental and purchase properties across India with AI recommendations, interactive maps, smart search, site visit booking, and more.

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React, Vite, Tailwind CSS, React Router, Axios, Leaflet.js |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Auth | JWT + bcrypt |
| AI | Google Gemini API |
| Payments | Razorpay Sandbox |
| Images | Cloudinary + Multer |
| PDF | PDFKit |

## Project Structure

```
NestFinder/
├── client/          # React frontend (Vite)
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── context/      # Auth context
│   │   ├── pages/        # Route pages
│   │   └── services/     # API service layer
│   └── package.json
├── server/          # Express backend
│   ├── config/           # DB & Cloudinary config
│   ├── controllers/      # Route controllers (MVC)
│   ├── middleware/       # Auth, upload, error handling
│   ├── models/           # Mongoose schemas
│   ├── routes/           # API routes
│   ├── utils/            # Helpers, seed data, AI engine
│   └── package.json
└── README.md
```

## Features

- **Authentication** — Register/Login with JWT, role-based access (buyer, owner, admin)
- **Property Listings** — CRUD for owners, multi-image upload, sold/rented status
- **Smart Search** — Filters for city, locality, price, BHK, amenities
- **Map View** — Leaflet.js with property markers and popups
- **Favourites** — Save/unsave properties
- **AI Recommendations** — Onboarding quiz + score-based matching engine
- **Similar Properties** — Location, price, category, BHK based matching
- **AI Chatbot** — Gemini-powered general & property-specific assistant
- **Site Visit Booking** — Schedule visits with date/time
- **Razorpay Payments** — Token amount payment (sandbox + demo mode)
- **Rental Agreement PDF** — Auto-generated downloadable agreements
- **Admin Dashboard** — Verify listings, delete fakes, view stats
- **Verified Badge** — Admin-approved listing indicator
- **Ratings & Reviews** — Rate property owners
- **Neighborhood Insights** — Nearby schools, hospitals, transport (mock data)

## Setup Instructions

### Prerequisites

- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- (Optional) Cloudinary, Gemini API, Razorpay sandbox keys

### 1. Clone & Install

```bash
cd NestFinder

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Environment Variables

**Server** — Copy `server/.env.example` to `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/nestfinder
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
GEMINI_API_KEY=your_gemini_api_key
RAZORPAY_KEY_ID=rzp_test_xxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_secret
CLIENT_URL=http://localhost:5173
```

**Client** — Copy `client/.env.example` to `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxx
```

> **Note:** The app works in demo mode without Cloudinary, Gemini, or Razorpay keys. Mock responses and placeholder images are used as fallbacks.

### 3. Seed Sample Data

```bash
cd server
npm run seed
```

This creates demo users and 10 sample properties.

### 4. Run Development Servers

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api

## Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@nestfinder.com | admin123 |
| Owner | owner1@nestfinder.com | owner123 |
| Buyer | buyer@nestfinder.com | buyer123 |

## API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get profile |
| PUT | `/api/auth/preferences` | Save onboarding quiz |
| GET | `/api/properties` | List with filters |
| GET | `/api/properties/:id` | Property detail + similar + neighborhood |
| POST | `/api/properties` | Create listing (owner) |
| GET | `/api/favourites` | User favourites |
| POST | `/api/favourites/:id` | Toggle favourite |
| GET | `/api/recommendations` | AI recommendations |
| POST | `/api/bookings` | Book site visit |
| POST | `/api/payments/create-order` | Razorpay order |
| POST | `/api/payments/verify` | Verify payment |
| GET | `/api/pdf/agreement/:id` | Download rental PDF |
| POST | `/api/ai/chat` | General AI chatbot |
| POST | `/api/ai/chat/property/:id` | Property AI chatbot |
| GET | `/api/admin/stats` | Admin statistics |
| PUT | `/api/admin/properties/:id/verify` | Verify listing |

## License

MIT — Built for hackathon MVP demonstration.
