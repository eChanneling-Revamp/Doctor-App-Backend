# Doctor App Backend

A comprehensive backend service for an online doctor consultation and appointment scheduling system built with **TypeScript**, **Express.js**, **Prisma ORM**, and **PostgreSQL**.

## 📋 Overview

This project is a RESTful API backend for the eChanneling platform, enabling doctors and patients to manage appointments, sessions, prescriptions, and authentication in a seamless manner. The application includes features like OTP-based authentication, JWT token management, biometric support, password reset, and comprehensive API endpoints for managing medical consultations.

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Language**: TypeScript (97.6%)
- **Framework**: Express.js v5.1.0
- **Database**: PostgreSQL with Prisma ORM v5.22.0
- **Database Scripting**: PLpgSQL (2.4%)
- **Authentication**: JWT & bcrypt
- **Additional Tools**:
  - Nodemailer for email notifications
  - PDFKit for PDF generation
  - Date-fns for date manipulation
  - CORS for cross-origin requests
  - Dotenv for environment variables

## 📦 Dependencies

### Core Dependencies
```json
{
  "@prisma/client": "^5.22.0",
  "bcrypt": "^6.0.0",
  "cors": "^2.8.5",
  "date-fns": "^4.1.0",
  "dotenv": "^17.3.1",
  "express": "^5.1.0",
  "jsonwebtoken": "^9.0.3",
  "nodemailer": "^7.0.10",
  "pdfkit": "^0.17.2"
}
```

### Development Dependencies
```json
{
  "nodemon": "^3.1.11",
  "prisma": "^5.22.0",
  "ts-node": "^10.9.2",
  "typescript": "^5.9.3"
}
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL database
- npm or yarn package manager

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/eChanneling-Revamp/Doctor-App-Backend.git
cd Doctor-App-Backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
Create a `.env` file in the root directory:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/doctor_app"
JWT_SECRET="your_jwt_secret_key"
PORT=3000
NODE_ENV=development
```

4. **Initialize Prisma and database**
```bash
npx prisma migrate dev --name init
npx prisma generate
```

5. **Start the development server**
```bash
npm run dev
```

The server will start on `http://localhost:3000`

## 📜 Available Scripts

```bash
# Development mode with auto-reload
npm run dev

# Build TypeScript to JavaScript
npm run build

# Start production server
npm start
```

## 🏗️ Project Structure

```
src/
├── controllers/           # Route handlers and business logic
├── routes/               # API endpoints
├── middleware/           # Custom middleware (auth, validation, etc.)
├── models/              # Prisma schema and database models
├── services/            # Business logic and utilities
├── config/              # Configuration files
└── server.ts            # Application entry point
```

## 🔑 Key Features

### Authentication & Security
- ✅ User registration and login with email verification
- ✅ OTP-based authentication flow
- ✅ JWT token-based session management
- ✅ Password reset functionality
- ✅ Biometric authentication support
- ✅ bcrypt password hashing

### Doctor Management
- ✅ Doctor profile management
- ✅ Income and earnings tracking
- ✅ Schedule management

### Appointment System
- ✅ Appointment creation and scheduling
- ✅ Appointment status tracking
- ✅ Appointment cancellation and rescheduling
- ✅ Appointment history

### Session Management
- ✅ Consultation session creation
- ✅ Session status updates
- ✅ Session history and tracking

### Prescriptions
- ✅ Prescription creation and management
- ✅ Prescription history
- ✅ PDF prescription generation

## 📝 Recent Commits & Development

The project has active development with recent contributions including:
- Add schedule and appointment APIs with Prisma
- Updated appointment management modules
- Authentication controller updates
- Prescription module enhancements
- Session management system
- Income tracking route and controller
- Full authentication flow with OTP and password reset

## 🔐 Environment Configuration

Create a `.env` file with the following variables:

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/doctor_app

# Authentication
JWT_SECRET=your_secret_key_here

# Server
PORT=3000
NODE_ENV=development

# Email (for Nodemailer)
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_email_password

# Application
APP_NAME=Doctor App
APP_VERSION=1.0.0
```

## 🤝 Team Contributors

- **sakuni rajapaksha** - Lead developer
- **Udara-E** - Full stack developer
- **NuwangiSubasingha** - Backend developer
- **Sakith Umagiliya** - Initial setup

## 📚 API Documentation

### Authentication Endpoints
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `POST /auth/logout` - User logout
- `POST /auth/send-otp` - Send OTP for verification
- `POST /auth/verify-otp` - Verify OTP
- `POST /auth/reset-password` - Reset password

### Appointment Endpoints
- `GET /appointments` - Get all appointments
- `POST /appointments` - Create new appointment
- `GET /appointments/:id` - Get appointment by ID
- `PUT /appointments/:id` - Update appointment
- `DELETE /appointments/:id` - Cancel appointment

### Session Endpoints
- `GET /sessions` - Get all sessions
- `POST /sessions` - Create new session
- `GET /sessions/:id` - Get session by ID
- `PUT /sessions/:id` - Update session

### Prescription Endpoints
- `GET /prescriptions` - Get all prescriptions
- `POST /prescriptions` - Create new prescription
- `GET /prescriptions/:id` - Get prescription by ID
- `GET /prescriptions/:id/pdf` - Generate prescription PDF

### Income Endpoints
- `GET /income` - Get income data
- `GET /income/monthly` - Get monthly income

## 🐛 Error Handling

The API uses standard HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## 🔄 Database Migrations

Run migrations with:
```bash
# Create a new migration
npx prisma migrate dev --name migration_name

# Apply migrations to production
npx prisma migrate deploy

# Reset database (development only)
npx prisma migrate reset
```

## 📦 Prisma Studio

Explore your database visually with:
```bash
npx prisma studio
```

## 🚦 Testing

_Testing framework to be implemented_

## 📞 Support & Contact

For issues or questions:
- GitHub Issues: [Report here](https://github.com/eChanneling-Revamp/Doctor-App-Backend/issues)
- Email: sakunirajapaksha007@gmail.com

## 📄 License

ISC License - See LICENSE file for details

## 🎯 Future Enhancements

- [ ] API rate limiting
- [ ] Comprehensive API documentation (Swagger/OpenAPI)
- [ ] Unit and integration tests
- [ ] Docker containerization
- [ ] CI/CD pipeline
- [ ] Payment gateway integration
- [ ] Real-time notifications (WebSocket)
- [ ] Video consultation support

---

**Last Updated**: May 2026  
**Repository**: [eChanneling-Revamp/Doctor-App-Backend](https://github.com/eChanneling-Revamp/Doctor-App-Backend)
