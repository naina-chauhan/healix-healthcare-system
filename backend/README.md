# Healix Backend API

Backend API for the Healix Healthcare Management System built with Node.js, Express.js, and MongoDB.

## Features

- JWT-based authentication
- Role-based access control (Admin, Doctor, Patient)
- RESTful API endpoints
- MongoDB with Mongoose ODM
- Password encryption with bcrypt
- Input validation
- Error handling middleware

## Installation

1. Install dependencies:
```bash
cd backend
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/healix
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
```

4. Start MongoDB (if running locally)

5. Run the server:
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Users
- `GET /api/users` - Get all users (admin only)
- `PUT /api/users/profile` - Update user profile (protected)

### Patients
- `GET /api/patients` - Get all patients (admin, doctor)
- `GET /api/patients/:id` - Get patient by ID
- `PUT /api/patients/:id` - Update patient (admin)
- `DELETE /api/patients/:id` - Delete patient (admin)

### Doctors
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get doctor by ID
- `PUT /api/doctors/:id` - Update doctor (admin)
- `DELETE /api/doctors/:id` - Delete doctor (admin)

### Appointments
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/:id` - Get appointment by ID
- `POST /api/appointments` - Create appointment
- `PUT /api/appointments/:id` - Update appointment
- `DELETE /api/appointments/:id` - Delete appointment

### Medical Records
- `GET /api/records` - Get all records
- `GET /api/records/:id` - Get record by ID
- `POST /api/records` - Create record (admin, doctor)
- `PUT /api/records/:id` - Update record (admin, doctor)
- `DELETE /api/records/:id` - Delete record (admin)

### Billing
- `GET /api/billing` - Get all bills
- `GET /api/billing/:id` - Get bill by ID
- `POST /api/billing` - Create bill (admin)
- `PUT /api/billing/:id` - Update bill (admin)
- `DELETE /api/billing/:id` - Delete bill (admin)

## Project Structure

```
backend/
├── config/
│   └── db.js              # Database configuration
├── controllers/           # Request handlers
│   ├── authController.js
│   ├── patientController.js
│   ├── doctorController.js
│   ├── appointmentController.js
│   ├── recordController.js
│   └── billingController.js
├── middleware/            # Custom middleware
│   ├── auth.js           # Authentication & authorization
│   └── errorHandler.js   # Error handling
├── models/               # Mongoose models
│   ├── User.js
│   ├── Patient.js
│   ├── Doctor.js
│   ├── Appointment.js
│   ├── MedicalRecord.js
│   └── Bill.js
├── routes/               # API routes
│   ├── authRoutes.js
│   ├── userRoutes.js
│   ├── patientRoutes.js
│   ├── doctorRoutes.js
│   ├── appointmentRoutes.js
│   ├── recordRoutes.js
│   └── billingRoutes.js
├── .env.example          # Environment variables template
├── .gitignore
├── package.json
├── README.md
└── server.js             # Entry point
```

## Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Role-Based Access

- **Admin**: Full access to all endpoints
- **Doctor**: Can view patients, manage appointments, create/update medical records
- **Patient**: Can view own data, book appointments, view own records and bills

## Error Handling

The API returns consistent error responses:
```json
{
  "success": false,
  "message": "Error message here"
}
```

## Success Response Format

```json
{
  "success": true,
  "data": { ... },
  "count": 10  // For list endpoints
}
```
