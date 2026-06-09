# 🌸 Sparkle Beauty Studio
### Premium Beauty & Wellness Booking Platform
**Service Provider: Gayathri Saxena** | Banjara Hills, Hyderabad

---

## ✨ Features

### Customer Features
- 🏠 **Luxury Home Page** — Hero slider, featured services, testimonials, category grid
- 💄 **Services Catalog** — Filter by category, price, sort by rating/popularity, instant search, grid/list view
- 📅 **Smart Booking System** — Step-by-step booking with real-time slot availability
- 💳 **Payment UI** — UPI, Credit/Debit Card, Net Banking, Wallets, Pay at Salon
- 👤 **Customer Dashboard** — View, cancel, reschedule appointments + profile management
- ⭐ **Reviews & Ratings** — Write reviews, upload photos, like reviews
- 📱 **WhatsApp Integration** — Quick booking and support via WhatsApp

### Admin Features (Gayathri Saxena)
- 📊 **Analytics Dashboard** — Revenue charts, booking trends, category distribution
- 📋 **Appointment Management** — View/update all appointments, filter by status/date
- 🛎 **Service Management** — Add/edit/delete services, manage pricing
- 👥 **Customer Management** — View all customers, spending history
- 💰 **Revenue Tracking** — Daily, weekly revenue with visual charts

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, React 18, Tailwind CSS |
| Animations | Framer Motion |
| Charts | Recharts |
| Carousel | Swiper.js |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT (JSON Web Tokens) |
| Forms | React Hook Form |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or [MongoDB Atlas](https://cloud.mongodb.com))

### 1. Clone / Open the project
```
cd "Sparkle Beauty Studio"
```

### 2. Start the Backend
```bash
cd backend
npm install
npm run seed        # Seed sample data (services + admin account)
npm run dev         # Start backend on http://localhost:5000
```

### 3. Start the Frontend
```bash
cd frontend
npm install
npm run dev         # Start frontend on http://localhost:3000
```

### 4. Open in Browser
Visit: **http://localhost:3000**

---

## 🔑 Login Credentials

| Role | Email | Password |
|------|-------|----------|
| **Admin** (Gayathri Saxena) | `gayathri@sparklebeauty.com` | `Admin@123` |
| Customer | `priya@example.com` | `Customer@123` |
| Customer | `sneha@example.com` | `Customer@123` |

---

## 📁 Project Structure

```
Sparkle Beauty Studio/
├── backend/
│   ├── config/          # Database configuration
│   ├── models/          # Mongoose schemas (User, Service, Appointment, Review)
│   ├── controllers/     # Business logic
│   ├── routes/          # API routes
│   ├── middleware/       # JWT auth middleware
│   ├── server.js        # Express server
│   ├── seed.js          # Sample data seeder
│   └── .env             # Environment variables
│
├── frontend/
│   ├── app/
│   │   ├── page.js              # Home page
│   │   ├── services/page.js     # Services catalog
│   │   ├── booking/page.js      # Booking flow
│   │   ├── dashboard/page.js    # Customer dashboard
│   │   ├── admin/page.js        # Admin dashboard
│   │   ├── login/page.js        # Login
│   │   ├── register/page.js     # Register
│   │   └── profile/page.js      # User profile
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Footer.js
│   │   └── WhatsAppButton.js
│   ├── context/
│   │   └── AuthContext.js       # Auth state management
│   ├── lib/
│   │   └── api.js               # Axios API helpers
│   └── tailwind.config.js
│
└── README.md
```

---

## 🌐 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/profile` | Get user profile |
| PUT | `/api/auth/profile` | Update profile |
| PUT | `/api/auth/change-password` | Change password |

### Services
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/services` | Get all services (with filters) |
| GET | `/api/services/:id` | Get service by ID |
| POST | `/api/services` | Create service (Admin) |
| PUT | `/api/services/:id` | Update service (Admin) |
| DELETE | `/api/services/:id` | Delete service (Admin) |

### Appointments
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/appointments/slots` | Get available time slots |
| POST | `/api/appointments` | Create appointment |
| GET | `/api/appointments/my` | Get user's appointments |
| PUT | `/api/appointments/:id/cancel` | Cancel appointment |
| PUT | `/api/appointments/:id/reschedule` | Reschedule appointment |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/stats` | Dashboard statistics |
| GET | `/api/admin/appointments` | All appointments |
| PUT | `/api/admin/appointments/:id/status` | Update status |
| GET | `/api/admin/customers` | All customers |

---

## 🎨 Design Theme

- **Colors**: Soft Pink · Rose Gold · White · Gold
- **Style**: Glassmorphism, Luxury Salon Aesthetic
- **Fonts**: Playfair Display (headings) + Inter (body)
- **Effects**: Smooth animations, hover effects, gradient text
- **Responsive**: Mobile, Tablet, Desktop

---

## 📱 WhatsApp Integration

WhatsApp number configured in `.env.local`:
```
NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210
```

---

## 🏪 Salon Information

- **Name**: Sparkle Beauty Studio
- **Owner**: Gayathri Saxena  
- **Location**: Plot 42, Road No. 10, Banjara Hills, Hyderabad 500034
- **Hours**: Mon–Sat 9AM–8PM · Sunday 10AM–6PM
- **Phone**: +91 98765 43210

---

*Built with ❤️ for Sparkle Beauty Studio by Gayathri Saxena*
