import mongoose from "mongoose";
import dotenv from "dotenv";

// Load environment variables
dotenv.config({ path: ".env" });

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

// Check setup
const checkSetup = async () => {
  try {
    await connectDB();
    
    console.log("\n🔍 Checking CareSync Hospital Management System Setup...\n");
    
    // Check admin
    console.log("👨‍💼 Checking Admin User...");
    const admin = await User.findOne({ email: "admin@gmail.com", role: "Admin" });
    if (admin) {
      console.log("✅ Admin found:");
      console.log(`   📧 Email: ${admin.email}`);
      console.log(`   👤 Name: ${admin.firstName} ${admin.lastName}`);
      console.log(`   📱 Phone: ${admin.phone}`);
      console.log(`   🔑 Password: 123456789`);
    } else {
      console.log("❌ Admin not found!");
      console.log("   Run: npm run setup:admin");
    }
    
    // Check doctors
    console.log("\n👨‍⚕️ Checking Doctors...");
    const doctors = await User.find({ role: "Doctor" });
    
    if (doctors.length > 0) {
      console.log(`✅ Found ${doctors.length} doctors:`);
      doctors.forEach((doctor, index) => {
        console.log(`   ${index + 1}. Dr. ${doctor.firstName} ${doctor.lastName}`);
        console.log(`      📧 Email: ${doctor.email}`);
        console.log(`      🏥 Department: ${doctor.doctorDepartment}`);
        console.log(`      🔑 Password: doctor123`);
        console.log(`      🖼️  Avatar: ${doctor.docAvatar?.url || 'Not set'}`);
        console.log("");
      });
    } else {
      console.log("❌ No doctors found!");
      console.log("   Run: npm run setup:doctors");
    }
    
    // Summary
    console.log("📊 Setup Summary:");
    console.log(`   👨‍💼 Admin: ${admin ? '✅ Found' : '❌ Missing'}`);
    console.log(`   👨‍⚕️ Doctors: ${doctors.length} found`);
    
    if (admin && doctors.length >= 10) {
      console.log("\n🎉 Setup is complete! You can now:");
      console.log("   • Login as admin: admin@gmail.com / 123456789");
      console.log("   • Login as any doctor: [email] / doctor123");
      console.log("   • Start the application");
    } else {
      console.log("\n⚠️  Setup is incomplete! Run:");
      console.log("   npm run setup");
    }
    
    mongoose.connection.close();
    console.log("\n✅ Database connection closed.");
    
  } catch (error) {
    console.error("❌ Check error:", error);
    mongoose.connection.close();
  }
};

// Run the check
checkSetup(); 