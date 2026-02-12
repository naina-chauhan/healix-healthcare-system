# Healix Deployment Guide

Complete guide for deploying Healix to production.

## Table of Contents
1. [Deployment Options](#deployment-options)
2. [MongoDB Atlas Setup](#mongodb-atlas-setup)
3. [Backend Deployment](#backend-deployment)
4. [Frontend Deployment](#frontend-deployment)
5. [Environment Variables](#environment-variables)
6. [Post-Deployment](#post-deployment)

## Deployment Options

### Recommended Stack
- **Database**: MongoDB Atlas (Free tier available)
- **Backend**: Render / Railway / Heroku
- **Frontend**: Vercel / Netlify

### Alternative Options
- **Full Stack**: AWS / Google Cloud / Azure
- **Container**: Docker + Kubernetes
- **VPS**: DigitalOcean / Linode

## MongoDB Atlas Setup

### 1. Create Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for free account
3. Create a new organization

### 2. Create Cluster
1. Click "Build a Database"
2. Choose "FREE" tier (M0)
3. Select cloud provider and region (closest to your users)
4. Name your cluster (e.g., "healix-cluster")
5. Click "Create"

### 3. Configure Database Access
1. Go to "Database Access" in left sidebar
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Username: `healix_admin`
5. Generate secure password (save it!)
6. Database User Privileges: "Read and write to any database"
7. Click "Add User"

### 4. Configure Network Access
1. Go to "Network Access" in left sidebar
2. Click "Add IP Address"
3. For development: Click "Allow Access from Anywhere" (0.0.0.0/0)
4. For production: Add specific IP addresses of your servers
5. Click "Confirm"

### 5. Get Connection String
1. Go to "Database" in left sidebar
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string:
   ```
   mongodb+srv://healix_admin:<password>@healix-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. Replace `<password>` with your actual password
6. Add database name: `mongodb+srv://healix_admin:password@healix-cluster.xxxxx.mongodb.net/healix?retryWrites=true&w=majority`

## Backend Deployment

### Option 1: Render (Recommended)

#### 1. Prepare Repository
```bash
cd backend
# Ensure package.json has start script
```

#### 2. Create Render Account
1. Go to [Render](https://render.com)
2. Sign up with GitHub

#### 3. Create Web Service
1. Click "New +" → "Web Service"
2. Connect your GitHub repository
3. Configure:
   - **Name**: healix-backend
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

#### 4. Add Environment Variables
Click "Environment" and add:
```
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://healix_admin:password@cluster.mongodb.net/healix
JWT_SECRET=your_production_secret_here
JWT_EXPIRE=7d
```

#### 5. Deploy
1. Click "Create Web Service"
2. Wait for deployment (5-10 minutes)
3. Note your backend URL: `https://healix-backend.onrender.com`

### Option 2: Railway

#### 1. Install Railway CLI
```bash
npm install -g @railway/cli
```

#### 2. Login and Deploy
```bash
cd backend
railway login
railway init
railway up
```

#### 3. Add Environment Variables
```bash
railway variables set MONGODB_URI="your_connection_string"
railway variables set JWT_SECRET="your_secret"
railway variables set NODE_ENV="production"
```

### Option 3: Heroku

#### 1. Install Heroku CLI
Download from [Heroku CLI](https://devcenter.heroku.com/articles/heroku-cli)

#### 2. Deploy
```bash
cd backend
heroku login
heroku create healix-backend
git push heroku main
```

#### 3. Set Environment Variables
```bash
heroku config:set MONGODB_URI="your_connection_string"
heroku config:set JWT_SECRET="your_secret"
heroku config:set NODE_ENV="production"
```

## Frontend Deployment

### Option 1: Vercel (Recommended)

#### 1. Prepare for Deployment
Create `vercel.json` in root:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

#### 2. Deploy via Vercel CLI
```bash
npm install -g vercel
vercel login
vercel
```

#### 3. Or Deploy via GitHub
1. Go to [Vercel](https://vercel.com)
2. Sign up with GitHub
3. Click "New Project"
4. Import your repository
5. Configure:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

#### 4. Add Environment Variable
```
VITE_API_URL=https://healix-backend.onrender.com/api
```

#### 5. Deploy
Click "Deploy" and wait 2-3 minutes

### Option 2: Netlify

#### 1. Create `netlify.toml`
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

#### 2. Deploy via Netlify CLI
```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

#### 3. Or Deploy via GitHub
1. Go to [Netlify](https://netlify.com)
2. Sign up with GitHub
3. Click "Add new site" → "Import an existing project"
4. Choose your repository
5. Configure:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`

#### 4. Add Environment Variable
Go to Site settings → Environment variables:
```
VITE_API_URL=https://healix-backend.onrender.com/api
```

## Environment Variables

### Backend (.env)
```env
# Production settings
NODE_ENV=production
PORT=5000

# MongoDB Atlas
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/healix?retryWrites=true&w=majority

# JWT (Generate secure secret)
JWT_SECRET=use_crypto_random_bytes_32_hex
JWT_EXPIRE=7d

# CORS (Add your frontend URL)
FRONTEND_URL=https://healix.vercel.app
```

### Frontend (.env)
```env
# API endpoint
VITE_API_URL=https://healix-backend.onrender.com/api
```

### Generate Secure JWT Secret
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Post-Deployment

### 1. Update CORS
In `backend/server.js`, update CORS configuration:
```javascript
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
```

### 2. Test API
```bash
curl https://healix-backend.onrender.com/api/health
```

Expected response:
```json
{
  "status": "OK",
  "message": "Healix API is running"
}
```

### 3. Test Frontend
1. Visit your frontend URL
2. Try to login
3. Check browser console for errors
4. Verify API calls are working

### 4. Create Admin User
Use Postman or curl:
```bash
curl -X POST https://healix-backend.onrender.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@healix.com",
    "password": "SecurePassword123!",
    "role": "admin",
    "phone": "1234567890"
  }'
```

### 5. Monitor Application
- **Render**: Check logs in dashboard
- **Vercel**: Check deployment logs
- **MongoDB Atlas**: Monitor database metrics

## Security Checklist

- [ ] Use strong JWT_SECRET (32+ characters)
- [ ] Enable HTTPS (automatic on Vercel/Render)
- [ ] Restrict MongoDB IP whitelist in production
- [ ] Use environment variables for all secrets
- [ ] Enable rate limiting (add express-rate-limit)
- [ ] Set secure password requirements
- [ ] Regular security updates (`npm audit`)
- [ ] Enable MongoDB backup
- [ ] Set up error monitoring (Sentry)
- [ ] Configure proper CORS origins

## Performance Optimization

### Backend
1. Enable compression:
```bash
npm install compression
```

```javascript
import compression from 'compression';
app.use(compression());
```

2. Add caching headers
3. Use MongoDB indexes (already configured)
4. Enable connection pooling

### Frontend
1. Already optimized with Vite
2. Code splitting enabled
3. Assets minified in production build
4. Use CDN for static assets

## Monitoring

### Recommended Tools
- **Uptime**: UptimeRobot (free)
- **Errors**: Sentry (free tier)
- **Analytics**: Google Analytics
- **Logs**: Render/Vercel built-in logs

### Health Check Endpoint
Already available at: `GET /api/health`

Set up monitoring to ping this endpoint every 5 minutes.

## Backup Strategy

### Database Backup
1. MongoDB Atlas automatic backups (enabled by default)
2. Manual backup:
```bash
mongodump --uri="mongodb+srv://user:pass@cluster.mongodb.net/healix"
```

### Code Backup
- Use Git and GitHub
- Tag releases: `git tag v1.0.0`
- Keep production branch separate

## Troubleshooting

### Backend Not Starting
- Check environment variables
- Verify MongoDB connection string
- Check Render/Railway logs

### Frontend Can't Connect to Backend
- Verify VITE_API_URL is correct
- Check CORS configuration
- Ensure backend is running

### Database Connection Failed
- Verify MongoDB Atlas IP whitelist
- Check connection string format
- Ensure database user has correct permissions

## Scaling

### When to Scale
- Response time > 2 seconds
- CPU usage > 80%
- Memory usage > 80%
- Database connections maxed out

### How to Scale
1. **Render**: Upgrade to paid plan for more resources
2. **Database**: Upgrade MongoDB Atlas tier
3. **CDN**: Add Cloudflare for static assets
4. **Caching**: Add Redis for session management

## Cost Estimate

### Free Tier (Development)
- MongoDB Atlas: Free (M0)
- Render: Free (with limitations)
- Vercel: Free
- **Total**: $0/month

### Production (Small Scale)
- MongoDB Atlas: $9/month (M10)
- Render: $7/month (Starter)
- Vercel: Free (Pro $20/month for team)
- **Total**: $16-36/month

### Production (Medium Scale)
- MongoDB Atlas: $57/month (M30)
- Render: $25/month (Standard)
- Vercel: $20/month (Pro)
- **Total**: $102/month

## Support

For deployment issues:
1. Check service status pages
2. Review deployment logs
3. Consult service documentation
4. Open support ticket with hosting provider

---

🚀 **Your Healix application is now live!**
