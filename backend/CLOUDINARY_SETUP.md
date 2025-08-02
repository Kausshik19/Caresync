# CareSync Hospital Management System - Cloudinary Setup Guide

## 🎯 Overview

This guide explains how to set up Cloudinary for hosting doctor profile images in the CareSync Hospital Management System.

## 📋 Prerequisites

1. **Cloudinary Account**: Sign up at [cloudinary.com](https://cloudinary.com)
2. **Environment Variables**: Configure your `.env` file with Cloudinary credentials
3. **Doctor Images**: Ensure `dashboard/public/` contains the doctor images

## 🔧 Environment Setup

### 1. Get Cloudinary Credentials

1. Log in to your Cloudinary dashboard
2. Go to **Dashboard** → **Account Details**
3. Copy your credentials:
   - Cloud Name
   - API Key
   - API Secret

### 2. Configure Environment Variables

Add these to your `.env` file:

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## 🚀 Setup Process

### Step 1: Upload Images to Cloudinary

```bash
cd backend
npm run upload:images
```

This script will:
- ✅ Upload all doctor images from `dashboard/public/`
- ✅ Optimize images (400x400, face crop, auto quality)
- ✅ Store in `caresync/doctors` folder
- ✅ Generate Cloudinary URLs
- ✅ Display setup data for database

### Step 2: Setup Database with Cloudinary URLs

```bash
npm run setup:cloudinary
```

This script will:
- ✅ Add admin user: `admin@gmail.com` / `123456789`
- ✅ Add 10 doctors with Cloudinary image URLs
- ✅ Use optimized Cloudinary URLs for all doctor avatars

### Step 3: Verify Setup

```bash
npm run check
```

## 📊 Expected Output

### Upload Script Output:
```
🚀 Starting CareSync Doctor Images Upload to Cloudinary...

📤 Uploading Dr. Sarah Johnson (doc1.jpg)...
✅ Uploaded: Dr. Sarah Johnson
   📍 URL: https://res.cloudinary.com/your-cloud/image/upload/v1/caresync/doctors/caresync_doctor_sarah_johnson
   🆔 Public ID: caresync_doctor_sarah_johnson

📤 Uploading Dr. Michael Chen (doc2.jpg)...
✅ Uploaded: Dr. Michael Chen
   📍 URL: https://res.cloudinary.com/your-cloud/image/upload/v1/caresync/doctors/caresync_doctor_michael_chen
   🆔 Public ID: caresync_doctor_michael_chen

...

✅ Successfully uploaded 10 images to Cloudinary
📁 Folder: caresync/doctors
🔗 All images are now available via Cloudinary URLs
```

### Setup Script Output:
```
🚀 Starting CareSync Hospital Management System Setup with Cloudinary...

👨‍💼 Setting up default admin...
✅ Successfully added default admin to the database!
📧 Admin Email: admin@gmail.com
🔑 Admin Password: 123456789

👨‍⚕️ Setting up doctors with Cloudinary images...
✅ Added Dr. Sarah Johnson - Cardiology (sarah.johnson@caresync.com)
   🖼️  Avatar: https://res.cloudinary.com/your-cloud/image/upload/v1/caresync/doctors/caresync_doctor_sarah_johnson
✅ Added Dr. Michael Chen - Neurology (michael.chen@caresync.com)
   🖼️  Avatar: https://res.cloudinary.com/your-cloud/image/upload/v1/caresync/doctors/caresync_doctor_michael_chen

...

📊 Doctors Summary:
✅ Successfully added: 10 doctors
⚠️  Skipped (already exist): 0 doctors
🔑 All doctors use password: doctor123
☁️  All images are hosted on Cloudinary

🎉 Setup Complete!
============================================================
📋 Login Credentials:
👨‍💼 Admin: admin@gmail.com / 123456789
👨‍⚕️ Doctors: [email] / doctor123
☁️  Images: All doctor images are hosted on Cloudinary
============================================================
```

## 👥 Default Users with Cloudinary Images

| Doctor | Email | Department | Cloudinary URL |
|--------|-------|------------|----------------|
| Dr. Sarah Johnson | sarah.johnson@caresync.com | Cardiology | `caresync_doctor_sarah_johnson` |
| Dr. Michael Chen | michael.chen@caresync.com | Neurology | `caresync_doctor_michael_chen` |
| Dr. Emily Rodriguez | emily.rodriguez@caresync.com | Pediatrics | `caresync_doctor_emily_rodriguez` |
| Dr. James Wilson | james.wilson@caresync.com | Orthopedics | `caresync_doctor_james_wilson` |
| Dr. Lisa Thompson | lisa.thompson@caresync.com | Dermatology | `caresync_doctor_lisa_thompson` |
| Dr. David Brown | david.brown@caresync.com | Oncology | `caresync_doctor_david_brown` |
| Dr. Maria Garcia | maria.garcia@caresync.com | Radiology | `caresync_doctor_maria_garcia` |
| Dr. Robert Taylor | robert.taylor@caresync.com | ENT | `caresync_doctor_robert_taylor` |
| Dr. Jennifer Anderson | jennifer.anderson@caresync.com | Physical Therapy | `caresync_doctor_jennifer_anderson` |
| Dr. Christopher Martinez | christopher.martinez@caresync.com | Cardiology | `caresync_doctor_christopher_martinez` |

## 🖼️ Image Optimization

All uploaded images are automatically optimized:

- **Size**: 400x400 pixels
- **Crop**: Face-focused crop
- **Quality**: Auto-optimized
- **Format**: Auto-selected best format
- **Folder**: `caresync/doctors/`

## 🔧 Available Scripts

```bash
# Upload images to Cloudinary
npm run upload:images

# Setup database with Cloudinary URLs
npm run setup:cloudinary

# Setup database with local file paths (legacy)
npm run setup

# Check current setup
npm run check

# Individual setup options
npm run setup:admin
npm run setup:doctors
```

## 🔍 Troubleshooting

### If upload fails:
1. Check Cloudinary credentials in `.env`
2. Verify internet connection
3. Ensure doctor images exist in `dashboard/public/`

### If images don't load:
1. Check Cloudinary URLs in database
2. Verify Cloudinary account is active
3. Check image public IDs

### If setup fails:
1. Verify MongoDB connection
2. Check environment variables
3. Run `npm run check` to see current status

## 🌐 Cloudinary Dashboard

After upload, you can view your images in the Cloudinary dashboard:

1. Log in to [cloudinary.com](https://cloudinary.com)
2. Go to **Media Library**
3. Navigate to `caresync/doctors/` folder
4. View and manage uploaded images

## 📈 Benefits of Cloudinary

- ✅ **Global CDN**: Fast image delivery worldwide
- ✅ **Automatic Optimization**: Reduced file sizes
- ✅ **Responsive Images**: Automatic format selection
- ✅ **Reliable Hosting**: 99.9% uptime guarantee
- ✅ **Easy Management**: Web dashboard for image management
- ✅ **Cost Effective**: Generous free tier

## 🚀 Next Steps

1. **Test the application** with Cloudinary images
2. **Monitor image performance** in Cloudinary dashboard
3. **Add more doctors** using the same process
4. **Customize image transformations** as needed

---

**CareSync Hospital Management System** is now fully configured with Cloudinary image hosting! 🏥☁️✨ 