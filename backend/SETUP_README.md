# CareSync Hospital Management System - Database Setup

This guide explains how to set up the default admin user and doctors in the database.

## 📋 Prerequisites

1. Make sure MongoDB is running
2. Ensure your `.env` file is configured with `MONGO_URI`
3. Install dependencies: `npm install`

## 🚀 Quick Setup

### Option 1: Use the Comprehensive Setup Script (Recommended)

```bash
cd backend
node setupDefaultData.js
```

This script will:
- ✅ Add default admin user: `admin@gmail.com` / `123456789`
- ✅ Add 10 doctors with profile pictures
- ✅ Use correct image paths from `dashboard/public/`
- ✅ Skip existing users to avoid duplicates

### Option 2: Use Individual Scripts

#### Add Admin Only
```bash
cd backend
node addAdmin.js
```

#### Add Doctors Only
```bash
cd backend
node addMultipleDoctors.js
```

## 👥 Default Users

### Admin User
- **Email:** `admin@gmail.com`
- **Password:** `123456789`
- **Role:** Admin

### Doctor Users
All doctors use password: `doctor123`

| Doctor | Email | Department |
|--------|-------|------------|
| Dr. Sarah Johnson | sarah.johnson@caresync.com | Cardiology |
| Dr. Michael Chen | michael.chen@caresync.com | Neurology |
| Dr. Emily Rodriguez | emily.rodriguez@caresync.com | Pediatrics |
| Dr. James Wilson | james.wilson@caresync.com | Orthopedics |
| Dr. Lisa Thompson | lisa.thompson@caresync.com | Dermatology |
| Dr. David Brown | david.brown@caresync.com | Oncology |
| Dr. Maria Garcia | maria.garcia@caresync.com | Radiology |
| Dr. Robert Taylor | robert.taylor@caresync.com | ENT |
| Dr. Jennifer Anderson | jennifer.anderson@caresync.com | Physical Therapy |
| Dr. Christopher Martinez | christopher.martinez@caresync.com | Cardiology |

## 🖼️ Profile Pictures

All doctor profile pictures are stored in `dashboard/public/`:
- `doc1.jpg` - Dr. Sarah Johnson
- `doc2.jpg` - Dr. Michael Chen
- `doc3.jpg` - Dr. Emily Rodriguez
- `doc4.jpg` - Dr. James Wilson
- `doc5.jpg` - Dr. Lisa Thompson
- `doc6.jpg` - Dr. David Brown
- `doc7.jpg` - Dr. Maria Garcia
- `doc8.jpg` - Dr. Robert Taylor
- `doc9.jpg` - Dr. Jennifer Anderson
- `doc10.jpg` - Dr. Christopher Martinez

## 🔧 Troubleshooting

### If you get connection errors:
1. Check your `.env` file has the correct `MONGO_URI`
2. Ensure MongoDB is running
3. Verify the database name is correct

### If users already exist:
- The scripts will skip existing users and show a summary
- This is normal behavior to prevent duplicates

### If you need to reset the database:
1. Drop the `HOSPITAL_MANAGEMENT_SYSTEM` database
2. Run the setup script again

## 📊 Expected Output

When running `setupDefaultData.js`, you should see:

```
🚀 Starting CareSync Hospital Management System Setup...

👨‍💼 Setting up default admin...
✅ Successfully added default admin to the database!
📧 Admin Email: admin@gmail.com
🔑 Admin Password: 123456789

👨‍⚕️ Setting up doctors...
✅ Added Dr. Sarah Johnson - Cardiology (sarah.johnson@caresync.com)
✅ Added Dr. Michael Chen - Neurology (michael.chen@caresync.com)
...

📊 Doctors Summary:
✅ Successfully added: 10 doctors
⚠️  Skipped (already exist): 0 doctors
🔑 All doctors use password: doctor123

🎉 Setup Complete!
==================================================
📋 Login Credentials:
👨‍💼 Admin: admin@gmail.com / 123456789
👨‍⚕️ Doctors: [email] / doctor123
==================================================
✅ Database connection closed.
``` 