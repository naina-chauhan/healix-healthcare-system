# Healix - Quick Start Guide

Get Healix up and running in 5 minutes!

## 🚀 Quick Setup

### Step 1: Install MongoDB
Make sure MongoDB is installed and running on your system.

**Windows:**
```bash
# Start MongoDB service
net start MongoDB
```

**Mac/Linux:**
```bash
# Start MongoDB
sudo systemctl start mongod
```

### Step 2: Setup Backend

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
echo "PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/healix
JWT_SECRET=healix_secret_key_2026
NODE_ENV=development" > .env

# Start backend server
npm start
```

✅ Backend running on `http://localhost:5000`

### Step 3: Setup Frontend

Open a new terminal:

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

✅ Frontend running on `http://localhost:5173`

## 🎯 Test the Application

### Login as Admin
1. Open `http://localhost:5173`
2. Select **Admin** role
3. Click **Register** (first time)
   - Name: Admin User
   - Email: admin@healix.com
   - Password: admin123
4. Click **Sign In**

### Login as Doctor
1. Select **Doctor** role
2. Click **Register**
   - Fill in doctor details (specialization, department, etc.)
3. Click **Sign In**

### Login as Patient
1. Select **Patient** role
2. Click **Register**
   - Fill in patient details (age, gender, blood group, etc.)
3. Click **Sign In**

## 📱 Features to Explore

### As Admin:
- View hospital statistics
- Manage doctors and patients
- View all appointments
- Check revenue charts

### As Doctor:
- View your patients
- Manage appointments
- Add medical records
- View weekly schedule

### As Patient:
- Book appointments
- View medical records
- Check bills
- View prescriptions

## 🔧 Troubleshooting

### MongoDB Connection Error
```bash
# Check if MongoDB is running
mongosh

# If not running, start it
# Windows: net start MongoDB
# Mac/Linux: sudo systemctl start mongod
```

### Port Already in Use
```bash
# Backend (5000)
# Change PORT in backend/.env

# Frontend (5173)
# Vite will automatically use next available port
```

### Dependencies Error
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📚 Next Steps

- Read `README.md` for detailed documentation
- Check `docs/ARCHITECTURE.md` for system design
- See `docs/DEPLOYMENT.md` for production deployment
- Explore API documentation in `backend/API_DOCUMENTATION.md`

## 💡 Tips

1. **Use Chrome DevTools** to inspect API calls
2. **Check Console** for any errors
3. **MongoDB Compass** to view database
4. **Postman Collection** available in `backend/Healix_API.postman_collection.json`

---

**Happy Coding! 🎉**
