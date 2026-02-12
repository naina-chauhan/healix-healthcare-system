# Healix - Healthcare Management System

A comprehensive full-stack healthcare management system built for Indian healthcare providers. Healix enables seamless management of patients, doctors, appointments, medical records, and billing.

## 🏥 Project Overview

Healix is designed specifically for the Indian healthcare market with:
- Indian doctor and patient data
- Indian Rupee (₹) currency
- Indian phone number formats
- Major Indian city locations
- Role-based access control (Admin, Doctor, Patient)

## 🚀 Tech Stack

### Frontend
- **React.js** with TypeScript
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **React Router** - Navigation
- **Lucide React** - Icons

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** - Authentication
- **bcrypt** - Password hashing

## 📁 Project Structure

```
Healix/
├── frontend/           # React frontend application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── contexts/      # React contexts (Auth)
│   │   ├── data/          # Mock data
│   │   ├── hooks/         # Custom hooks
│   │   ├── lib/           # Utility functions
│   │   └── types/         # TypeScript types
│   ├── public/            # Static assets
│   └── package.json
│
├── backend/            # Node.js backend API
│   ├── config/            # Database configuration
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Auth & error handling
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   └── server.js
│
├── docs/               # Documentation
│   ├── ARCHITECTURE.md
│   ├── DEPLOYMENT.md
│   └── PROJECT_SUMMARY.md
│
└── README.md           # This file
```

## 🎯 Features

### Admin Dashboard
- Hospital-wide statistics and analytics
- Manage doctors and patients
- View all appointments
- Revenue tracking with charts
- Department management

### Doctor Dashboard
- View assigned patients
- Manage appointments
- Weekly schedule overview
- Patient medical history
- Add diagnoses and prescriptions

### Patient Dashboard
- Book appointments
- View medical records
- Check prescriptions
- View and pay bills
- Health vitals tracking

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/healix
JWT_SECRET=your_secure_jwt_secret_key_here
NODE_ENV=development
```

4. Start the backend server:
```bash
npm start
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## 👥 User Roles & Access

### Admin
- **Email**: admin@healix.com
- **Password**: admin123
- **Access**: Full system control

### Doctor
- Register with specialization, department, experience, qualification, license number
- **Access**: Patient management, appointments, medical records

### Patient
- Register with age, gender, blood group, address
- **Access**: Book appointments, view records, pay bills

## 🔐 Authentication

- JWT-based authentication
- Role-based authorization
- Secure password hashing with bcrypt
- Protected routes on both frontend and backend

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Patients
- `GET /api/patients` - Get all patients
- `GET /api/patients/:id` - Get patient by ID
- `POST /api/patients` - Create patient
- `PUT /api/patients/:id` - Update patient
- `DELETE /api/patients/:id` - Delete patient

### Doctors
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get doctor by ID
- `POST /api/doctors` - Create doctor
- `PUT /api/doctors/:id` - Update doctor
- `DELETE /api/doctors/:id` - Delete doctor

### Appointments
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/:id` - Get appointment by ID
- `POST /api/appointments` - Create appointment
- `PUT /api/appointments/:id` - Update appointment
- `DELETE /api/appointments/:id` - Delete appointment

### Medical Records
- `GET /api/records` - Get all records
- `GET /api/records/patient/:patientId` - Get patient records
- `POST /api/records` - Create record
- `PUT /api/records/:id` - Update record

### Billing
- `GET /api/billing` - Get all bills
- `GET /api/billing/patient/:patientId` - Get patient bills
- `POST /api/billing` - Create bill
- `PUT /api/billing/:id` - Update bill status

## 🎨 Design Features

- Modern, clean UI with purple (#a855f7) and blue (#3b82f6) gradient theme
- Responsive design for all screen sizes
- Split-screen login page with healthcare imagery
- Role-specific dashboards
- Interactive charts and statistics
- Glass-morphism effects
- Smooth animations and transitions

## 💰 Indian Localization

- Currency: Indian Rupee (₹)
- Phone format: 10-digit Indian mobile numbers
- Locations: Major Indian cities (Mumbai, Delhi, Bangalore, etc.)
- Names: Indian doctor and patient names
- Consultation fees in INR (₹500-₹1000 range)

## 📝 Sample Data

The system includes mock data with:
- 6 Indian patients from different cities
- 5 Indian doctors with various specializations
- Multiple appointments, medical records, and bills
- Realistic Indian healthcare scenarios

## 🚀 Deployment

See `docs/DEPLOYMENT.md` for detailed deployment instructions for:
- Frontend: Vercel/Netlify
- Backend: Render/Railway/AWS
- Database: MongoDB Atlas

## 🤝 Contributing

This is a project for Indian healthcare providers. Contributions are welcome!

## 📄 License

This project is for educational and commercial use.

## 📧 Support

For support and queries, contact the development team.

---

**Built with ❤️ for Indian Healthcare**
