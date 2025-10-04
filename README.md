# Fluxo - Creative Agency Website

A modern creative agency website built with the MERN stack, featuring smooth animations, responsive design, and a complete blog management system.

## 🚀 Tech Stack
- **Frontend**: React.js + Vite, Tailwind CSS, Framer Motion
- **Backend**: Node.js, Express.js, MongoDB
- **Authentication**: JWT
- **Email**: Nodemailer
- **Deployment**: Vercel (Frontend), Render (Backend), MongoDB Atlas

## ✨ Features
- ✅ Modern landing page with smooth animations
- ✅ Fully responsive design (mobile-first)
- ✅ Contact form with email integration
- ✅ Blog system with public viewing
- ✅ Admin dashboard for blog management (CRUD)
- ✅ JWT authentication for admin routes
- ✅ SEO-friendly URLs and meta tags
- ✅ Rate limiting and security middleware
- ✅ Image optimization and lazy loading

## 🏗️ Project Structure
```
fluxo/
├── frontend/                 # React + Vite application
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── utils/          # Utility functions
│   │   └── main.jsx        # App entry point
│   ├── public/             # Static assets
│   └── package.json
├── backend/                 # Express API server
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   ├── scripts/            # Setup scripts
│   └── server.js           # Server entry point
├── DEPLOYMENT.md           # Deployment guide
└── package.json           # Root package.json
```

## 🚀 Quick Start

### Option 1: Automated Setup
```bash
npm run setup
```

### Option 2: Manual Setup

1. **Install Dependencies**
```bash
npm run install-deps
```

2. **Environment Configuration**
```bash
# Backend
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI, JWT secret, and email settings

# Frontend  
cd ../frontend
cp .env.example .env
# Edit .env if needed (usually defaults are fine for development)
```

3. **Database Setup**
```bash
cd backend
npm run setup
```

4. **Start Development Servers**
```bash
# From root directory
npm run dev
```

## 🌐 Access Points

- **Website**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin
- **API Health**: http://localhost:5000/api/health

**Default Admin Credentials:**
- Username: `admin`
- Password: `admin123`

## 📝 Environment Variables

### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/fluxo
JWT_SECRET=your-super-secret-jwt-key-here
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
CONTACT_EMAIL=hello@fluxo.studio
NODE_ENV=development
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
VITE_SITE_URL=http://localhost:3000
```

## 🚀 Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed production deployment instructions.

### Quick Deploy Summary:
1. **Database**: MongoDB Atlas
2. **Backend**: Render (or Railway, Heroku)
3. **Frontend**: Vercel (or Netlify)

## 📧 Email Configuration

### Gmail Setup (Recommended for development)
1. Enable 2-factor authentication
2. Generate an App Password
3. Use App Password as `EMAIL_PASS`

### Production Email Services
- SendGrid
- Mailgun  
- AWS SES
- Postmark

## 🎨 Customization

### Brand Colors
Edit `frontend/tailwind.config.js`:
```js
colors: {
  primary: {
    50: '#f0f9ff',
    500: '#3b82f6',  // Main brand color
    600: '#2563eb',
    700: '#1d4ed8',
  }
}
```

### Content
Edit the content in:
- `backend/scripts/setup.js` (sample blog posts)
- Frontend components for static content

## 🔧 Available Scripts

### Root Directory
- `npm run setup` - Complete automated setup
- `npm run dev` - Start both frontend and backend
- `npm run build` - Build frontend for production
- `npm run install-deps` - Install all dependencies

### Backend
- `npm run dev` - Start development server with nodemon
- `npm run start` - Start production server
- `npm run setup` - Initialize database with sample data

### Frontend  
- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🛡️ Security Features

- JWT authentication for admin routes
- Password hashing with bcrypt
- Rate limiting on API endpoints
- CORS configuration
- Input validation and sanitization
- Helmet.js security headers

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly navigation
- Optimized images and lazy loading

## 🎭 Animation Features

- Framer Motion for smooth animations
- Scroll-triggered animations
- Hover effects and micro-interactions
- Loading states and transitions

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Check MongoDB URI in `.env`
   - Ensure MongoDB is running (local) or accessible (Atlas)

2. **Email Not Sending**
   - Verify email credentials
   - Check Gmail App Password setup
   - Test with `/api/contact/test` endpoint

3. **Build Errors**
   - Clear node_modules and reinstall
   - Check Node.js version (18+ required)

4. **CORS Issues**
   - Update CORS origin in `backend/server.js`
   - Check frontend/backend URLs match

### Debug Commands
```bash
# Test API health
curl http://localhost:5000/api/health

# Test email (development only)
curl http://localhost:5000/api/contact/test
```

## 📄 License

MIT License - feel free to use this project for your own creative agency!

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For questions or issues:
- Check the troubleshooting section above
- Review the deployment guide
- Open an issue on GitHub

---

**Built with ❤️ by the Fluxo Team**

*Ready to launch your creative agency? This template provides everything you need to get started quickly and professionally.*