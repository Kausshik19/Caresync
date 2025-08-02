import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcrypt";

// Load environment variables
dotenv.config({ path: ".env" });

// Default Admin data
const defaultAdmin = {
  firstName: "Admin",
  lastName: "User",
  email: "admin@gmail.com",
  phone: "03001234560",
  nic: "1234567890100",
  dob: new Date("1980-01-01"),
  gender: "Male",
  password: "123456789",
  role: "Admin",
  docAvatar: {
    public_id: "admin_avatar",
    url: "https://res.cloudinary.com/ddosh1myt/image/upload/v1/admin_avatar"
  }
};

// Doctor data with correct image paths from dashboard/public
const doctors = [
  {
    firstName: "Dr. Sarah",
    lastName: "Johnson",
    email: "sarah.johnson@caresync.com",
    phone: "03001234562",
    nic: "1234567890102",
    dob: new Date("1980-05-15"),
    gender: "Female",
    password: "doctor123",
    role: "Doctor",
    doctorDepartment: "Cardiology",
    docAvatar: {
      public_id: "doctor_sarah_johnson",
      url: "/dashboard/doc1.jpg"
    }
  },
  {
    firstName: "Dr. Michael",
    lastName: "Chen",
    email: "michael.chen@caresync.com",
    phone: "03001234563",
    nic: "1234567890103",
    dob: new Date("1975-08-22"),
    gender: "Male",
    password: "doctor123",
    role: "Doctor",
    doctorDepartment: "Neurology",
    docAvatar: {
      public_id: "doctor_michael_chen",
      url: "/dashboard/doc2.jpg"
    }
  },
  {
    firstName: "Dr. Emily",
    lastName: "Rodriguez",
    email: "emily.rodriguez@caresync.com",
    phone: "03001234564",
    nic: "1234567890104",
    dob: new Date("1982-03-10"),
    gender: "Female",
    password: "doctor123",
    role: "Doctor",
    doctorDepartment: "Pediatrics",
    docAvatar: {
      public_id: "doctor_emily_rodriguez",
      url: "/dashboard/doc3.jpg"
    }
  },
  {
    firstName: "Dr. James",
    lastName: "Wilson",
    email: "james.wilson@caresync.com",
    phone: "03001234565",
    nic: "1234567890105",
    dob: new Date("1978-11-30"),
    gender: "Male",
    password: "doctor123",
    role: "Doctor",
    doctorDepartment: "Orthopedics",
    docAvatar: {
      public_id: "doctor_james_wilson",
      url: "/dashboard/doc4.jpg"
    }
  },
  {
    firstName: "Dr. Lisa",
    lastName: "Thompson",
    email: "lisa.thompson@caresync.com",
    phone: "03001234566",
    nic: "1234567890106",
    dob: new Date("1985-07-18"),
    gender: "Female",
    password: "doctor123",
    role: "Doctor",
    doctorDepartment: "Dermatology",
    docAvatar: {
      public_id: "doctor_lisa_thompson",
      url: "/dashboard/doc5.jpg"
    }
  },
  {
    firstName: "Dr. David",
    lastName: "Brown",
    email: "david.brown@caresync.com",
    phone: "03001234567",
    nic: "1234567890107",
    dob: new Date("1973-12-05"),
    gender: "Male",
    password: "doctor123",
    role: "Doctor",
    doctorDepartment: "Oncology",
    docAvatar: {
      public_id: "doctor_david_brown",
      url: "/dashboard/doc6.jpg"
    }
  },
  {
    firstName: "Dr. Maria",
    lastName: "Garcia",
    email: "maria.garcia@caresync.com",
    phone: "03001234568",
    nic: "1234567890108",
    dob: new Date("1981-09-14"),
    gender: "Female",
    password: "doctor123",
    role: "Doctor",
    doctorDepartment: "Radiology",
    docAvatar: {
      public_id: "doctor_maria_garcia",
      url: "/dashboard/doc7.jpg"
    }
  },
  {
    firstName: "Dr. Robert",
    lastName: "Taylor",
    email: "robert.taylor@caresync.com",
    phone: "03001234569",
    nic: "1234567890109",
    dob: new Date("1976-04-25"),
    gender: "Male",
    password: "doctor123",
    role: "Doctor",
    doctorDepartment: "ENT",
    docAvatar: {
      public_id: "doctor_robert_taylor",
      url: "/dashboard/doc8.jpg"
    }
  },
  {
    firstName: "Dr. Jennifer",
    lastName: "Anderson",
    email: "jennifer.anderson@caresync.com",
    phone: "03001234570",
    nic: "1234567890110",
    dob: new Date("1983-01-20"),
    gender: "Female",
    password: "doctor123",
    role: "Doctor",
    doctorDepartment: "Physical Therapy",
    docAvatar: {
      public_id: "doctor_jennifer_anderson",
      url: "/dashboard/doc9.jpg"
    }
  },
  {
    firstName: "Dr. Christopher",
    lastName: "Martinez",
    email: "christopher.martinez@caresync.com",
    phone: "03001234571",
    nic: "1234567890111",
    dob: new Date("1979-06-12"),
    gender: "Male",
    password: "doctor123",
    role: "Doctor",
    doctorDepartment: "Cardiology",
    docAvatar: {
      public_id: "doctor_christopher_martinez",
      url: "/dashboard/doc10.jpg"
    }
  }
];

// Connect to database
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "HOSPITAL_MANAGEMENT_SYSTEM",
    });
    console.log("✅ Connected to database!");
  } catch (error) {
    console.error("❌ Database connection error:", error);
    process.exit(1);
  }
};

// Create User schema
const userSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: String,
  phone: String,
  nic: String,
  dob: Date,
  gender: String,
  password: String,
  role: String,
  doctorDepartment: String,
  docAvatar: {
    public_id: String,
    url: String
  }
});

const User = mongoose.model('User', userSchema);

// Add default admin to database
const addDefaultAdmin = async () => {
  try {
    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: defaultAdmin.email });
    if (existingAdmin) {
      console.log("⚠️  Admin already exists in database!");
      console.log("📧 Email:", defaultAdmin.email);
      console.log("🔑 Password: 123456789");
      return false;
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(defaultAdmin.password, 10);
    
    // Add new admin
    const newAdmin = new User({
      ...defaultAdmin,
      password: hashedPassword
    });
    
    await newAdmin.save();
    console.log("✅ Successfully added default admin to the database!");
    console.log("📧 Admin Email:", defaultAdmin.email);
    console.log("🔑 Admin Password: 123456789");
    return true;
    
  } catch (error) {
    console.error("❌ Error adding admin:", error);
    return false;
  }
};

// Add multiple doctors to database
const addMultipleDoctors = async () => {
  try {
    let addedCount = 0;
    let skippedCount = 0;
    
    for (const doctor of doctors) {
      // Check if doctor already exists
      const existingDoctor = await User.findOne({ email: doctor.email });
      if (existingDoctor) {
        console.log(`⚠️  Doctor ${doctor.firstName} ${doctor.lastName} already exists (${doctor.email})`);
        skippedCount++;
        continue;
      }
      
      // Hash password
      const hashedPassword = await bcrypt.hash(doctor.password, 10);
      
      // Create doctor
      const newDoctor = new User({
        ...doctor,
        password: hashedPassword
      });
      
      await newDoctor.save();
      console.log(`✅ Added Dr. ${doctor.firstName} ${doctor.lastName} - ${doctor.doctorDepartment} (${doctor.email})`);
      addedCount++;
    }
    
    console.log("\n📊 Doctors Summary:");
    console.log(`✅ Successfully added: ${addedCount} doctors`);
    console.log(`⚠️  Skipped (already exist): ${skippedCount} doctors`);
    console.log(`🔑 All doctors use password: doctor123`);
    
    return { addedCount, skippedCount };
    
  } catch (error) {
    console.error("❌ Error adding doctors:", error);
    return { addedCount: 0, skippedCount: 0 };
  }
};

// Main setup function
const setupDefaultData = async () => {
  try {
    await connectDB();
    
    console.log("\n🚀 Starting CareSync Hospital Management System Setup...\n");
    
    // Add default admin
    console.log("👨‍💼 Setting up default admin...");
    const adminAdded = await addDefaultAdmin();
    
    // Add doctors
    console.log("\n👨‍⚕️ Setting up doctors...");
    const { addedCount, skippedCount } = await addMultipleDoctors();
    
    console.log("\n🎉 Setup Complete!");
    console.log("=" * 50);
    console.log("📋 Login Credentials:");
    console.log("👨‍💼 Admin: admin@gmail.com / 123456789");
    console.log("👨‍⚕️ Doctors: [email] / doctor123");
    console.log("=" * 50);
    
    mongoose.connection.close();
    console.log("✅ Database connection closed.");
    
  } catch (error) {
    console.error("❌ Setup error:", error);
    mongoose.connection.close();
  }
};

// Run the setup
setupDefaultData(); 