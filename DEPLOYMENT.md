# Fluxo Deployment Guide

This guide will help you deploy the Fluxo creative agency website to production.

## Prerequisites

- Node.js 18+ installed
- MongoDB Atlas account (for database)
- Vercel account (for frontend)
- Render account (for backend)
- Email service (Gmail, SendGrid, etc.)

## Local Development Setup

### 1. Install Dependencies
```bash
npm run install-deps
```

### 2. Environment Configuration

#### Backend (.env)
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/fluxo
JWT_SECRET=your-super-secret-jwt-key-here-make-it-long-and-random
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
CONTACT_EMAIL=hello@fluxo.studio
PORT=5000
NODE_ENV=development
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

#### Frontend (.env)
```bash
cd frontend
cp .env.example .env
```

Edit `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_SITE_URL=http://localhost:3000
```

### 3. Database Setup
```bash
cd backend
npm run setup
```

### 4. Start Development Servers
```bash
# From root directory
npm run dev
```

Visit:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api/health
- Admin Panel: http://localhost:3000/admin

## Production Deployment

### 1. Database Setup (MongoDB Atlas)

1. Create a MongoDB Atlas account
2. Create a new cluster
3. Create a database user
4. Get your connection string
5. Replace `MONGODB_URI` in your environment variables

### 2. Backend Deployment (Render)

1. Push your code to GitHub
2. Create a new Web Service on Render
3. Connect your GitHub repository
4. Configure:
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && npm start`
   - **Environment**: Node.js

5. Add environment variables:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/fluxo
JWT_SECRET=your-super-secret-jwt-key-here
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
CONTACT_EMAIL=hello@fluxo.studio
NODE_ENV=production
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your-secure-password
```

6. Deploy and note your backend URL (e.g., `https://fluxo-backend.onrender.com`)

### 3. Frontend Deployment (Vercel)

1. Install Vercel CLI: `npm i -g vercel`
2. From the frontend directory: `cd frontend`
3. Build the project: `npm run build`
4. Deploy: `vercel --prod`

Or use Vercel's GitHub integration:

1. Connect your GitHub repository to Vercel
2. Set build settings:
   - **Framework Preset**: Vite
   - **Root Directory**: frontend
   - **Build Command**: `npm run build`
   - **Output Directory**: dist

3. Add environment variables:
```env
VITE_API_URL=https://your-backend-url.onrender.com/api
VITE_SITE_URL=https://your-frontend-url.vercel.app
```

### 4. Initialize Production Database

After both frontend and backend are deployed:

1. SSH into your Render backend or use their console
2. Run the setup script:
```bash
npm run setup
```

## Email Configuration

### Gmail Setup
1. Enable 2-factor authentication
2. Generate an App Password
3. Use the App Password as `EMAIL_PASS`

### Alternative Email Services
- **SendGrid**: Use their API
- **Mailgun**: SMTP or API
- **AWS SES**: SMTP configuration

## Domain Configuration (Optional)

### Custom Domain for Frontend (Vercel)
1. Add your domain in Vercel dashboard
2. Update DNS records as instructed
3. Update `VITE_SITE_URL` environment variable

### Custom Domain for Backend (Render)
1. Add custom domain in Render dashboard
2. Update DNS records
3. Update `VITE_API_URL` in frontend environment

## Security Checklist

- [ ] Strong JWT secret (32+ characters)
- [ ] Secure admin password
- [ ] HTTPS enabled (automatic with Vercel/Render)
- [ ] Environment variables properly set
- [ ] Database connection secured
- [ ] Email credentials secured
- [ ] Rate limiting enabled (included)
- [ ] CORS properly configured

## Monitoring & Maintenance

### Health Checks
- Backend: `https://your-backend-url.onrender.com/api/health`
- Frontend: Check if site loads properly

### Logs
- **Render**: View logs in dashboard
- **Vercel**: View function logs in dashboard

### Backups
- MongoDB Atlas provides automatic backups
- Consider exporting blog posts regularly

## Troubleshooting

### Common Issues

1. **CORS Errors**: Update CORS origin in `backend/server.js`
2. **Database Connection**: Check MongoDB Atlas IP whitelist
3. **Email Not Sending**: Verify email credentials and settings
4. **Build Failures**: Check Node.js version compatibility

### Debug Commands
```bash
# Test backend health
curl https://your-backend-url.onrender.com/api/health

# Test email configuration (development only)
curl https://your-backend-url.onrender.com/api/contact/test
```

## Performance Optimization

### Frontend
- Images are optimized and lazy-loaded
- Tailwind CSS purges unused styles
- Framer Motion animations are optimized

### Backend
- Database indexes are configured
- Rate limiting prevents abuse
- Compression middleware can be added

## Support

For issues or questions:
1. Check the logs in Render/Vercel dashboards
2. Verify environment variables
3. Test API endpoints individually
4. Check database connectivity

---

🎉 **Congratulations!** Your Fluxo creative agency website is now live!