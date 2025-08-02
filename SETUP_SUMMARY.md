# CareSync Hospital Management System - Complete Setup Guide

## 🎯 What We've Accomplished

✅ **Complete Rebranding**: Changed all references from "CuraFlow" to "CareSync"  
✅ **Default Admin Setup**: Created admin user with credentials `<admin_email>` / `<admin_password>`
✅ **Doctor Database**: Added 10 doctors with profile pictures from `dashboard/public/`  
✅ **Image Paths**: Updated all doctor images to use correct paths  
✅ **Setup Scripts**: Created comprehensive setup and verification tools  

## 🚀 Quick Start

### 1. Database Setup (Choose One)

#### Option A: With Cloudinary (Recommended)
```bash
cd backend
npm run upload:images    # Upload images to Cloudinary first
npm run setup:cloudinary # Setup with Cloudinary URLs
```

#### Option B: Local Images
```bash
cd backend
npm run setup
```

### 2. Verify Setup
```bash
npm run check
```

### 3. Start the Application
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend  
cd frontend
npm run dev

# Terminal 3 - Dashboard
cd dashboard
npm run dev
```

## 👥 Default Users

### Admin Access
- **Email:** `admin@gmail.com`
- **Password:** `123456789`
- **Role:** Admin (Full system access)

### Doctor Access
All doctors use password: `doctor123`

| Doctor | Email | Department | Image |
|--------|-------|------------|-------|
| Dr. Sarah Johnson | sarah.johnson@caresync.com | Cardiology | doc1.jpg |
| Dr. Michael Chen | michael.chen@caresync.com | Neurology | doc2.jpg |
| Dr. Emily Rodriguez | emily.rodriguez@caresync.com | Pediatrics | doc3.jpg |
| Dr. James Wilson | james.wilson@caresync.com | Orthopedics | doc4.jpg |
| Dr. Lisa Thompson | lisa.thompson@caresync.com | Dermatology | doc5.jpg |
| Dr. David Brown | david.brown@caresync.com | Oncology | doc6.jpg |
| Dr. Maria Garcia | maria.garcia@caresync.com | Radiology | doc7.jpg |
| Dr. Robert Taylor | robert.taylor@caresync.com | ENT | doc8.jpg |
| Dr. Jennifer Anderson | jennifer.anderson@caresync.com | Physical Therapy | doc9.jpg |
| Dr. Christopher Martinez | christopher.martinez@caresync.com | Cardiology | doc10.jpg |

## 📁 Files Created/Updated

### New Files
- `backend/setupDefaultData.js` - Comprehensive setup script
- `backend/setupDefaultDataCloudinary.js` - Setup script with Cloudinary URLs
- `backend/uploadDoctorImages.js` - Upload images to Cloudinary
- `backend/checkSetup.js` - Verification script
- `backend/SETUP_README.md` - Detailed setup guide
- `backend/CLOUDINARY_SETUP.md` - Cloudinary setup guide
- `frontend/src/components/CareSyncLogo.jsx` - New logo component
- `dashboard/src/components/CareSyncLogo.jsx` - Dashboard logo component

### Updated Files
- `README.md` - Updated title to CareSync
- `SYSTEM_ARCHITECTURE.md` - Updated all references
- `frontend/index.html` - Updated title
- `dashboard/index.html` - Updated title
- `frontend/src/config/config.js` - Updated URLs
- `dashboard/src/config/config.js` - Updated URLs
- All component files - Updated logo imports and branding
- `backend/addMultipleDoctors.js` - Updated image paths
- `backend/addAdmin.js` - Updated admin credentials

### Deleted Files
- `frontend/src/components/CureFlowLogo.jsx` - Old logo
- `dashboard/src/components/CureFlowLogo.jsx` - Old logo

## 🛠️ Available Scripts

```bash
# Backend scripts (in backend directory)
npm run upload:images      # Upload doctor images to Cloudinary
npm run setup:cloudinary   # Setup with Cloudinary URLs (recommended)
npm run setup              # Setup with local file paths
npm run setup:admin        # Add admin only
npm run setup:doctors      # Add doctors only
npm run check              # Verify current setup
```

## 🖼️ Image Assets

All doctor profile pictures are stored in `dashboard/public/`:
- `doc1.jpg` through `doc10.jpg` - Doctor profile pictures
- `doc.png` - Default doctor placeholder
- `docHolder.jpg` - Alternative placeholder

## 🔧 Configuration

### Environment Variables
Make sure your `.env` file contains:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET_KEY=your_jwt_secret
JWT_EXPIRES=7d
```

### URLs (Production)
- Frontend: `https://caresync-hospital-management-frontend.onrender.com`
- Backend: `https://caresync-hospital-management-backend.onrender.com`
- Dashboard: `https://caresync-hospital-management-dashboard.onrender.com`

## 🎉 Success Indicators

When setup is complete, you should see:
```
🎉 Setup Complete!
==================================================
📋 Login Credentials:
👨‍💼 Admin: admin@gmail.com / 123456789
👨‍⚕️ Doctors: [email] / doctor123
==================================================
```

## 🔍 Troubleshooting

### If setup fails:
1. Check MongoDB connection
2. Verify `.env` file configuration
3. Run `npm run check` to see current status

### If images don't load:
1. Ensure `dashboard/public/` contains all image files
2. Check image paths in database
3. Verify static file serving is configured

### If login fails:
1. Verify user exists in database
2. Check password hashing
3. Ensure JWT configuration is correct

## 📊 Database Schema

Users collection includes:
- `firstName`, `lastName` - User names
- `email` - Unique identifier
- `phone`, `nic`, `dob`, `gender` - Personal info
- `password` - Hashed password
- `role` - "Admin", "Doctor", or "Patient"
- `doctorDepartment` - For doctors only
- `docAvatar` - Profile picture object

## 🚀 Next Steps

1. **Test the application** with the provided credentials
2. **Add real patient data** as needed
3. **Customize branding** further if required
4. **Deploy to production** using the updated URLs
5. **Monitor system performance** and user activity

---

**CareSync Hospital Management System** is now fully configured and ready for use! 🏥✨ 