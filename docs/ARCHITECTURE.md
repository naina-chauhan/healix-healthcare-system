# Healix System Architecture

## Overview

Healix follows a modern three-tier architecture with clear separation of concerns.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    React Frontend                         │  │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐         │  │
│  │  │   Pages    │  │ Components │  │  Contexts  │         │  │
│  │  │            │  │            │  │            │         │  │
│  │  │ Dashboard  │  │  AppLayout │  │    Auth    │         │  │
│  │  │  Patients  │  │  StatCard  │  │            │         │  │
│  │  │  Doctors   │  │   Badge    │  │            │         │  │
│  │  │Appointments│  │    ...     │  │            │         │  │
│  │  └────────────┘  └────────────┘  └────────────┘         │  │
│  │                                                            │  │
│  │  React Router │ React Query │ TailwindCSS │ Shadcn/ui   │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              │                                   │
│                              │ HTTP/REST API                     │
│                              │ (JSON)                            │
└──────────────────────────────┼───────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                      APPLICATION LAYER                           │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                  Express.js Backend                       │  │
│  │                                                            │  │
│  │  ┌──────────────────────────────────────────────────┐   │  │
│  │  │              Middleware Layer                     │   │  │
│  │  │  ┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐         │   │  │
│  │  │  │ CORS │  │ Auth │  │ Error│  │ JSON │         │   │  │
│  │  │  └──────┘  └──────┘  └──────┘  └──────┘         │   │  │
│  │  └──────────────────────────────────────────────────┘   │  │
│  │                                                            │  │
│  │  ┌──────────────────────────────────────────────────┐   │  │
│  │  │                Routes Layer                       │   │  │
│  │  │  /api/auth  /api/patients  /api/doctors          │   │  │
│  │  │  /api/appointments  /api/records  /api/billing   │   │  │
│  │  └──────────────────────────────────────────────────┘   │  │
│  │                                                            │  │
│  │  ┌──────────────────────────────────────────────────┐   │  │
│  │  │             Controllers Layer                     │   │  │
│  │  │  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐   │   │  │
│  │  │  │  Auth  │ │Patient │ │ Doctor │ │Appoint │   │   │  │
│  │  │  │        │ │        │ │        │ │  ment  │   │   │  │
│  │  │  └────────┘ └────────┘ └────────┘ └────────┘   │   │  │
│  │  │  ┌────────┐ ┌────────┐                          │   │  │
│  │  │  │ Record │ │Billing │                          │   │  │
│  │  │  └────────┘ └────────┘                          │   │  │
│  │  └──────────────────────────────────────────────────┘   │  │
│  │                                                            │  │
│  │  ┌──────────────────────────────────────────────────┐   │  │
│  │  │              Models Layer                         │   │  │
│  │  │  User │ Patient │ Doctor │ Appointment           │   │  │
│  │  │  MedicalRecord │ Bill                             │   │  │
│  │  └──────────────────────────────────────────────────┘   │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              │                                   │
│                              │ Mongoose ODM                      │
│                              │                                   │
└──────────────────────────────┼───────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                        DATA LAYER                                │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    MongoDB Database                       │  │
│  │                                                            │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐               │  │
│  │  │  users   │  │ patients │  │ doctors  │               │  │
│  │  └──────────┘  └──────────┘  └──────────┘               │  │
│  │                                                            │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐               │  │
│  │  │appoint-  │  │ medical  │  │  bills   │               │  │
│  │  │  ments   │  │ records  │  │          │               │  │
│  │  └──────────┘  └──────────┘  └──────────┘               │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. User Authentication Flow
```
User Login
    │
    ├─> Frontend: LoginPage.tsx
    │       │
    │       ├─> POST /api/auth/login
    │       │
    │       ▼
    ├─> Backend: authRoutes.js
    │       │
    │       ├─> authController.login()
    │       │       │
    │       │       ├─> Find user in DB
    │       │       ├─> Compare password (bcrypt)
    │       │       ├─> Generate JWT token
    │       │       └─> Return token + user data
    │       │
    │       ▼
    ├─> Frontend: AuthContext
    │       │
    │       ├─> Store token in localStorage
    │       ├─> Set user state
    │       └─> Redirect to Dashboard
    │
    └─> Success: User logged in
```

### 2. Protected Route Access Flow
```
User Accesses Protected Page
    │
    ├─> Frontend: ProtectedRoute component
    │       │
    │       ├─> Check if authenticated
    │       │
    │       ├─> If NO: Redirect to /login
    │       │
    │       └─> If YES: Continue
    │
    ├─> API Request with Token
    │       │
    │       ├─> Header: Authorization: Bearer <token>
    │       │
    │       ▼
    ├─> Backend: auth.js middleware
    │       │
    │       ├─> Extract token
    │       ├─> Verify JWT
    │       ├─> Find user
    │       ├─> Check role authorization
    │       │
    │       ├─> If INVALID: 401 Unauthorized
    │       │
    │       └─> If VALID: Continue to controller
    │
    └─> Controller processes request
```

### 3. CRUD Operation Flow (Example: Create Appointment)
```
User Creates Appointment
    │
    ├─> Frontend: AppointmentsPage.tsx
    │       │
    │       ├─> Fill form
    │       ├─> Submit
    │       │
    │       ├─> POST /api/appointments
    │       │   Body: { patient, doctor, date, time, ... }
    │       │   Header: Authorization: Bearer <token>
    │       │
    │       ▼
    ├─> Backend: appointmentRoutes.js
    │       │
    │       ├─> Middleware: protect (verify token)
    │       │
    │       ├─> Controller: createAppointment()
    │       │       │
    │       │       ├─> Validate input
    │       │       ├─> Create appointment in DB
    │       │       └─> Return created appointment
    │       │
    │       ▼
    ├─> MongoDB: appointments collection
    │       │
    │       ├─> Insert document
    │       └─> Return inserted document
    │
    ├─> Backend: Return response
    │       │
    │       └─> 201 Created + appointment data
    │
    └─> Frontend: Update UI
            │
            ├─> Show success message
            └─> Refresh appointment list
```

## Component Architecture

### Frontend Component Hierarchy
```
App.tsx
│
├─> BrowserRouter
│   │
│   ├─> AuthProvider (Context)
│   │   │
│   │   └─> Routes
│   │       │
│   │       ├─> /login → LoginPage
│   │       │
│   │       └─> Protected Routes
│   │           │
│   │           ├─> AppLayout (Sidebar + Header)
│   │           │   │
│   │           │   ├─> /dashboard → Dashboard
│   │           │   ├─> /patients → PatientsPage
│   │           │   ├─> /doctors → DoctorsPage
│   │           │   ├─> /appointments → AppointmentsPage
│   │           │   ├─> /records → RecordsPage
│   │           │   └─> /billing → BillingPage
│   │           │
│   │           └─> Each page uses:
│   │               ├─> StatCard
│   │               ├─> StatusBadge
│   │               └─> UI components (Button, Table, etc.)
│   │
│   └─> Toaster (Notifications)
```

## Database Schema Relationships

```
┌──────────┐
│   User   │
│          │
│ id       │◄─────────┐
│ name     │          │
│ email    │          │
│ password │          │
│ role     │          │
└──────────┘          │
                      │
        ┌─────────────┼─────────────┐
        │             │             │
        │             │             │
   ┌────▼────┐   ┌───▼────┐   ┌───▼────┐
   │ Patient │   │ Doctor │   │ Admin  │
   │         │   │        │   │        │
   │ user_id │   │user_id │   │user_id │
   │ age     │   │special │   │        │
   │ gender  │   │dept    │   │        │
   │ blood   │   │license │   │        │
   └────┬────┘   └───┬────┘   └────────┘
        │            │
        │            │
        └────┬───────┘
             │
        ┌────▼──────────┐
        │  Appointment  │
        │               │
        │ patient_id    │
        │ doctor_id     │
        │ date          │
        │ status        │
        └────┬──────────┘
             │
        ┌────┼──────────┐
        │    │          │
   ┌────▼────▼───┐  ┌──▼────┐
   │Medical      │  │ Bill  │
   │Record       │  │       │
   │             │  │       │
   │patient_id   │  │patient│
   │doctor_id    │  │items  │
   │appointment  │  │total  │
   │diagnosis    │  │status │
   │prescription │  │       │
   └─────────────┘  └───────┘
```

## Security Architecture

### Authentication Flow
```
1. User Registration
   ├─> Password hashed with bcrypt (12 rounds)
   ├─> User stored in database
   └─> JWT token generated

2. User Login
   ├─> Password compared with bcrypt
   ├─> JWT token generated (expires in 7 days)
   └─> Token sent to client

3. Protected Requests
   ├─> Token sent in Authorization header
   ├─> Token verified with JWT secret
   ├─> User loaded from database
   └─> Request processed
```

### Authorization Levels
```
┌─────────────────────────────────────────────┐
│                   Admin                      │
│  ✓ All operations                           │
│  ✓ Manage users, patients, doctors          │
│  ✓ View all data                            │
│  ✓ Create/Update/Delete all resources       │
└─────────────────────────────────────────────┘
                    │
        ┌───────────┴───────────┐
        │                       │
┌───────▼──────────┐   ┌────────▼─────────┐
│     Doctor       │   │     Patient      │
│                  │   │                  │
│ ✓ View patients  │   │ ✓ View own data  │
│ ✓ Appointments   │   │ ✓ Book appts     │
│ ✓ Medical records│   │ ✓ View records   │
│ ✓ Create records │   │ ✓ View bills     │
└──────────────────┘   └──────────────────┘
```

## API Architecture

### RESTful Endpoints Pattern
```
Resource: /api/patients

GET    /api/patients          → List all patients
GET    /api/patients/:id      → Get single patient
POST   /api/patients          → Create patient (via registration)
PUT    /api/patients/:id      → Update patient
DELETE /api/patients/:id      → Delete patient

Same pattern for:
- /api/doctors
- /api/appointments
- /api/records
- /api/billing
```

### Request/Response Cycle
```
Client Request
    │
    ├─> HTTP Method + URL + Headers + Body
    │
    ▼
Express Middleware Chain
    │
    ├─> CORS middleware
    ├─> JSON parser
    ├─> Authentication (if protected)
    ├─> Authorization (if role-restricted)
    │
    ▼
Route Handler
    │
    ├─> Match route pattern
    ├─> Extract parameters
    │
    ▼
Controller
    │
    ├─> Validate input
    ├─> Business logic
    ├─> Database operations
    │
    ▼
Database
    │
    ├─> Query execution
    ├─> Return results
    │
    ▼
Controller
    │
    ├─> Format response
    ├─> Handle errors
    │
    ▼
Response
    │
    └─> JSON + Status Code
```

## Deployment Architecture

### Development
```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Frontend   │     │   Backend    │     │   MongoDB    │
│              │     │              │     │              │
│ localhost    │────▶│ localhost    │────▶│ localhost    │
│   :5173      │     │   :5000      │     │   :27017     │
└──────────────┘     └──────────────┘     └──────────────┘
```

### Production
```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Vercel     │     │    Render    │     │MongoDB Atlas │
│              │     │              │     │              │
│   Frontend   │────▶│   Backend    │────▶│   Database   │
│   (Static)   │     │   (Node.js)  │     │   (Cloud)    │
└──────────────┘     └──────────────┘     └──────────────┘
       │                     │                     │
       │                     │                     │
       └─────────────────────┴─────────────────────┘
                          HTTPS
```

## Technology Stack Details

### Frontend Stack
```
React 18.3.1
    ├─> TypeScript (Type safety)
    ├─> Vite (Build tool)
    ├─> React Router (Navigation)
    ├─> React Query (Data fetching)
    ├─> TailwindCSS (Styling)
    ├─> Shadcn/ui (Components)
    └─> Recharts (Data visualization)
```

### Backend Stack
```
Node.js + Express.js
    ├─> Mongoose (MongoDB ODM)
    ├─> JWT (Authentication)
    ├─> Bcrypt (Password hashing)
    ├─> CORS (Cross-origin)
    ├─> Dotenv (Environment)
    └─> Express Validator (Validation)
```

## Performance Considerations

### Frontend Optimization
- Code splitting with React Router
- Lazy loading of components
- Optimized bundle size with Vite
- Cached API responses with React Query
- Memoized components where needed

### Backend Optimization
- Database indexes on frequently queried fields
- Connection pooling with Mongoose
- Efficient query patterns
- Proper error handling
- Stateless authentication with JWT

### Database Optimization
- Indexed fields: user references, dates
- Proper schema design with references
- Efficient query patterns
- Connection pooling

---

This architecture provides:
- ✅ Scalability
- ✅ Maintainability
- ✅ Security
- ✅ Performance
- ✅ Separation of concerns
- ✅ Easy testing
- ✅ Clear data flow
