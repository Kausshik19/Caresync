# CareSync Hospital Management System - Master Scripts

## 🚀 **One-Command Setup & Run**

I've created master scripts that can run all CareSync commands from a single terminal. Choose the script for your operating system:

### **Windows Users:**
```bash
# Full setup and start all services
.\run-all.bat

# Install dependencies only
.\run-all.bat install

# Setup database only
.\run-all.bat setup

# Start services only
.\run-all.bat start

# Verify setup only
.\run-all.bat check

# Show help
.\run-all.bat help
```

### **Linux/Mac Users:**
```bash
# Make executable (first time only)
chmod +x run-all.sh

# Full setup and start all services
./run-all.sh

# Install dependencies only
./run-all.sh install

# Setup database only
./run-all.sh setup

# Start services only
./run-all.sh start

# Verify setup only
./run-all.sh check

# Show help
./run-all.sh help
```

### **Node.js Users (Cross-Platform):**
```bash
# Full setup and start all services
node run-all.js

# Install dependencies only
node run-all.js install

# Setup database only
node run-all.js setup

# Start services only
node run-all.js start

# Verify setup only
node run-all.js check

# Show help
node run-all.js help
```

## 📋 **What Each Command Does:**

### **Full Setup & Start (`run-all` or no parameter):**
1. ✅ Checks for `.env` file
2. ✅ Installs all dependencies (backend, frontend, dashboard)
3. ✅ Uploads doctor images to Cloudinary
4. ✅ Sets up database with admin and doctors
5. ✅ Verifies the setup
6. ✅ Starts all services (backend, frontend, dashboard)

### **Install Dependencies Only:**
- Installs npm packages for backend, frontend, and dashboard

### **Setup Database Only:**
- Uploads images to Cloudinary
- Creates admin user and 10 doctors
- Verifies the setup

### **Start Services Only:**
- Starts backend server (port 4000)
- Starts frontend server (port 5173)
- Starts dashboard server (port 5174)

### **Verify Setup Only:**
- Checks if admin and doctors exist in database
- Shows current setup status

## 🔧 **Prerequisites:**

### **1. Environment Variables**
Create a `.env` file in the `backend` directory:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET_KEY=your_jwt_secret
JWT_EXPIRES=7d
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

### **2. Node.js & npm**
Make sure you have Node.js and npm installed.

### **3. Doctor Images**
Ensure `dashboard/public/` contains:
- `doc1.jpg` through `doc10.jpg`

## 🎯 **Quick Start:**

### **For Windows:**
```bash
# Just run this one command!
.\run-all.bat
```

### **For Linux/Mac:**
```bash
# Make executable and run
chmod +x run-all.sh
./run-all.sh
```

### **For Any Platform:**
```bash
# Using Node.js script
node run-all.js
```

## 🌐 **After Running:**

### **Access URLs:**
- **Frontend:** http://localhost:5173
- **Dashboard:** http://localhost:5174
- **Backend API:** http://localhost:4000

### **Login Credentials:**
- **Admin:** `admin@gmail.com` / `123456789`
- **Doctors:** `[email]` / `doctor123`

## 📁 **Available Scripts:**

| Script | Platform | Description |
|--------|----------|-------------|
| `run-all.bat` | Windows | Batch file for Windows users |
| `run-all.sh` | Linux/Mac | Shell script for Unix systems |
| `run-all.js` | Cross-platform | Node.js script for any platform |

## 🔍 **Individual Commands (if needed):**

### **Backend Commands:**
```bash
cd backend
npm run upload:images      # Upload images to Cloudinary
npm run setup:cloudinary   # Setup database with Cloudinary URLs
npm run setup              # Setup with local file paths
npm run setup:admin        # Add admin only
npm run setup:doctors      # Add doctors only
npm run check              # Verify current setup
npm run dev                # Start backend server
```

### **Frontend Commands:**
```bash
cd frontend
npm run dev                # Start frontend server
```

### **Dashboard Commands:**
```bash
cd dashboard
npm run dev                # Start dashboard server
```

## 🛠️ **Troubleshooting:**

### **If scripts don't run:**
1. Make sure you're in the project root directory
2. Check if Node.js and npm are installed
3. Verify the `.env` file exists in `backend/`

### **If services don't start:**
1. Check if ports 4000, 5173, 5174 are available
2. Verify MongoDB connection in `.env`
3. Check Cloudinary credentials

### **If database setup fails:**
1. Verify MongoDB connection string
2. Check Cloudinary credentials
3. Ensure doctor images exist in `dashboard/public/`

## 🎉 **Success Indicators:**

When everything is working, you should see:
- ✅ All dependencies installed
- ✅ Images uploaded to Cloudinary
- ✅ Database setup completed
- ✅ All services started
- ✅ Access URLs displayed
- ✅ Login credentials shown

## 📊 **What Gets Created:**

### **Database:**
- 1 Admin user
- 10 Doctors with Cloudinary images
- All passwords properly hashed

### **Cloudinary:**
- 10 optimized doctor images
- Organized in `caresync/doctors` folder
- Global CDN URLs for fast loading

### **Services:**
- Backend API server
- Frontend patient interface
- Dashboard admin interface

---

**🎯 One command to rule them all!** Just run the appropriate script for your platform and everything will be set up and running! 🏥✨ 