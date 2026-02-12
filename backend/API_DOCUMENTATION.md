# Healix API Documentation

Complete API reference for the Healix Healthcare Management System.

## Base URL
```
Development: http://localhost:5000/api
Production: https://your-domain.com/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

### Response Format

#### Success Response
```json
{
  "success": true,
  "data": { ... },
  "count": 10  // For list endpoints
}
```

#### Error Response
```json
{
  "success": false,
  "message": "Error description"
}
```

## Endpoints

### Authentication

#### Register User
```http
POST /auth/register
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "patient",  // "admin", "doctor", or "patient"
  "phone": "1234567890",
  
  // For Patient role:
  "age": 35,
  "gender": "Male",  // "Male", "Female", or "Other"
  "bloodGroup": "O+",  // "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"
  "address": "123 Main St, City, State",
  
  // For Doctor role:
  "specialization": "Cardiology",
  "department": "Cardiology",
  "experience": 10,
  "qualification": "MD, FACC",
  "licenseNumber": "DOC123456",
  "consultationFee": 500
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "patient"
  }
}
```

#### Login
```http
POST /auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "patient",
    "phone": "1234567890",
    "avatar": null
  }
}
```

#### Get Current User
```http
GET /auth/me
```

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "patient",
    "phone": "1234567890",
    "isActive": true
  }
}
```

---

### Users

#### Get All Users
```http
GET /users
```

**Access:** Admin only  
**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 25,
  "data": [
    {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "patient",
      "phone": "1234567890",
      "isActive": true,
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

#### Update User Profile
```http
PUT /users/profile
```

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "name": "John Smith",
  "phone": "9876543210",
  "avatar": "https://example.com/avatar.jpg"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Smith",
    "email": "john@example.com",
    "phone": "9876543210",
    "avatar": "https://example.com/avatar.jpg"
  }
}
```

---

### Patients

#### Get All Patients
```http
GET /patients
```

**Access:** Admin, Doctor  
**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 15,
  "data": [
    {
      "id": "507f1f77bcf86cd799439011",
      "user": {
        "name": "John Doe",
        "email": "john@example.com",
        "phone": "1234567890"
      },
      "age": 35,
      "gender": "Male",
      "bloodGroup": "O+",
      "address": "123 Main St, City, State",
      "status": "Active",
      "emergencyContact": {
        "name": "Jane Doe",
        "phone": "9876543210",
        "relation": "Spouse"
      },
      "allergies": ["Penicillin"],
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

#### Get Patient by ID
```http
GET /patients/:id
```

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "user": {
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "1234567890"
    },
    "age": 35,
    "gender": "Male",
    "bloodGroup": "O+",
    "address": "123 Main St, City, State",
    "status": "Active",
    "medicalHistory": [
      {
        "condition": "Diabetes",
        "diagnosedDate": "2020-05-10T00:00:00Z",
        "notes": "Type 2, controlled with medication"
      }
    ]
  }
}
```

#### Update Patient
```http
PUT /patients/:id
```

**Access:** Admin  
**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "status": "Active",
  "address": "456 New Address, City, State",
  "emergencyContact": {
    "name": "Jane Doe",
    "phone": "9876543210",
    "relation": "Spouse"
  }
}
```

**Response:** `200 OK`

#### Delete Patient
```http
DELETE /patients/:id
```

**Access:** Admin  
**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Patient deleted successfully"
}
```

---

### Doctors

#### Get All Doctors
```http
GET /doctors
```

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 8,
  "data": [
    {
      "id": "507f1f77bcf86cd799439012",
      "user": {
        "name": "Dr. Sarah Johnson",
        "email": "sarah@healix.com",
        "phone": "9876543210",
        "avatar": "https://example.com/avatar.jpg"
      },
      "specialization": "Cardiology",
      "department": "Cardiology",
      "experience": 10,
      "qualification": "MD, FACC",
      "licenseNumber": "DOC123456",
      "consultationFee": 500,
      "status": "Available",
      "availability": [
        {
          "day": "Monday",
          "startTime": "09:00",
          "endTime": "17:00"
        }
      ]
    }
  ]
}
```

#### Get Doctor by ID
```http
GET /doctors/:id
```

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`

#### Update Doctor
```http
PUT /doctors/:id
```

**Access:** Admin  
**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "status": "Available",
  "consultationFee": 600,
  "availability": [
    {
      "day": "Monday",
      "startTime": "09:00",
      "endTime": "17:00"
    }
  ]
}
```

**Response:** `200 OK`

#### Delete Doctor
```http
DELETE /doctors/:id
```

**Access:** Admin  
**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`

---

### Appointments

#### Get All Appointments
```http
GET /appointments
```

**Headers:** `Authorization: Bearer <token>`  
**Note:** Patients see only their appointments, doctors see their assigned appointments, admins see all.

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 12,
  "data": [
    {
      "id": "507f1f77bcf86cd799439013",
      "patient": {
        "user": {
          "name": "John Doe",
          "email": "john@example.com",
          "phone": "1234567890"
        }
      },
      "doctor": {
        "user": {
          "name": "Dr. Sarah Johnson",
          "email": "sarah@healix.com",
          "phone": "9876543210"
        }
      },
      "date": "2024-03-15T00:00:00Z",
      "time": "10:00 AM",
      "department": "Cardiology",
      "reason": "Regular checkup",
      "status": "Scheduled",
      "notes": "",
      "createdAt": "2024-03-01T10:30:00Z"
    }
  ]
}
```

#### Get Appointment by ID
```http
GET /appointments/:id
```

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`

#### Create Appointment
```http
POST /appointments
```

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "patient": "507f1f77bcf86cd799439011",
  "doctor": "507f1f77bcf86cd799439012",
  "date": "2024-03-15",
  "time": "10:00 AM",
  "department": "Cardiology",
  "reason": "Regular checkup",
  "status": "Scheduled"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "id": "507f1f77bcf86cd799439013",
    "patient": "507f1f77bcf86cd799439011",
    "doctor": "507f1f77bcf86cd799439012",
    "date": "2024-03-15T00:00:00Z",
    "time": "10:00 AM",
    "department": "Cardiology",
    "reason": "Regular checkup",
    "status": "Scheduled"
  }
}
```

#### Update Appointment
```http
PUT /appointments/:id
```

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "status": "Completed",
  "notes": "Patient responded well to treatment"
}
```

**Response:** `200 OK`

#### Delete Appointment
```http
DELETE /appointments/:id
```

**Access:** Admin, Patient (own appointments)  
**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`

---

### Medical Records

#### Get All Records
```http
GET /records
```

**Headers:** `Authorization: Bearer <token>`  
**Note:** Patients see only their records.

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "id": "507f1f77bcf86cd799439014",
      "patient": {
        "user": {
          "name": "John Doe"
        }
      },
      "doctor": {
        "user": {
          "name": "Dr. Sarah Johnson"
        }
      },
      "diagnosis": "Hypertension",
      "symptoms": ["High blood pressure", "Headache"],
      "prescription": [
        {
          "medicine": "Amlodipine",
          "dosage": "5mg",
          "frequency": "Once daily",
          "duration": "30 days"
        }
      ],
      "labTests": [
        {
          "testName": "Blood Pressure",
          "result": "140/90 mmHg",
          "date": "2024-03-15T00:00:00Z"
        }
      ],
      "notes": "Patient advised to monitor blood pressure daily",
      "attachments": [],
      "createdAt": "2024-03-15T10:30:00Z"
    }
  ]
}
```

#### Get Record by ID
```http
GET /records/:id
```

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`

#### Create Medical Record
```http
POST /records
```

**Access:** Admin, Doctor  
**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "patient": "507f1f77bcf86cd799439011",
  "doctor": "507f1f77bcf86cd799439012",
  "appointment": "507f1f77bcf86cd799439013",
  "diagnosis": "Hypertension",
  "symptoms": ["High blood pressure", "Headache"],
  "prescription": [
    {
      "medicine": "Amlodipine",
      "dosage": "5mg",
      "frequency": "Once daily",
      "duration": "30 days"
    }
  ],
  "labTests": [
    {
      "testName": "Blood Pressure",
      "result": "140/90 mmHg",
      "date": "2024-03-15"
    }
  ],
  "notes": "Patient advised to monitor blood pressure daily"
}
```

**Response:** `201 Created`

#### Update Medical Record
```http
PUT /records/:id
```

**Access:** Admin, Doctor  
**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "notes": "Updated treatment plan",
  "prescription": [
    {
      "medicine": "Amlodipine",
      "dosage": "10mg",
      "frequency": "Once daily",
      "duration": "30 days"
    }
  ]
}
```

**Response:** `200 OK`

#### Delete Medical Record
```http
DELETE /records/:id
```

**Access:** Admin  
**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`

---

### Billing

#### Get All Bills
```http
GET /billing
```

**Headers:** `Authorization: Bearer <token>`  
**Note:** Patients see only their bills.

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 8,
  "data": [
    {
      "id": "507f1f77bcf86cd799439015",
      "patient": {
        "user": {
          "name": "John Doe"
        }
      },
      "invoiceNumber": "INV-1710501234567",
      "items": [
        {
          "description": "Consultation Fee",
          "amount": 500
        },
        {
          "description": "Lab Tests",
          "amount": 1500
        }
      ],
      "subtotal": 2000,
      "tax": 200,
      "discount": 0,
      "total": 2200,
      "status": "Pending",
      "paymentMethod": null,
      "paidDate": null,
      "createdAt": "2024-03-15T10:30:00Z"
    }
  ]
}
```

#### Get Bill by ID
```http
GET /billing/:id
```

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`

#### Create Bill
```http
POST /billing
```

**Access:** Admin  
**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "patient": "507f1f77bcf86cd799439011",
  "appointment": "507f1f77bcf86cd799439013",
  "items": [
    {
      "description": "Consultation Fee",
      "amount": 500
    },
    {
      "description": "Lab Tests",
      "amount": 1500
    }
  ],
  "subtotal": 2000,
  "tax": 200,
  "discount": 0,
  "total": 2200,
  "status": "Pending"
}
```

**Response:** `201 Created`

#### Update Bill
```http
PUT /billing/:id
```

**Access:** Admin  
**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "status": "Paid",
  "paymentMethod": "Card",
  "paidDate": "2024-03-15T10:30:00Z"
}
```

**Response:** `200 OK`

#### Delete Bill
```http
DELETE /billing/:id
```

**Access:** Admin  
**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`

---

## Error Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Invalid or missing token |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource doesn't exist |
| 500 | Internal Server Error |

## Rate Limiting

Currently no rate limiting is implemented. For production, consider adding:
- 100 requests per 15 minutes per IP
- 1000 requests per hour per authenticated user

## Pagination

For list endpoints, add query parameters:
```
GET /patients?page=1&limit=10
```

(Not currently implemented, but recommended for production)

## Filtering

For list endpoints, add query parameters:
```
GET /appointments?status=Scheduled&date=2024-03-15
```

(Not currently implemented, but recommended for production)

---

## Testing with cURL

### Register and Login
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test123","role":"admin","phone":"1234567890"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'

# Save the token from response
TOKEN="your_token_here"

# Get current user
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer $TOKEN"
```

## Postman Collection

Import the Postman collection from:
```
backend/Healix_API.postman_collection.json
```

This includes all endpoints with example requests.

---

For more information, see the main [README.md](../README.md) or [backend README](README.md).
