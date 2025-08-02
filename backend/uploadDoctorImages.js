import cloudinary from "cloudinary";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Load environment variables
dotenv.config({ path: ".env" });

// Configure Cloudinary
cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Doctor images mapping
const doctorImages = [
  { name: "Dr. Sarah Johnson", file: "doc1.jpg", department: "Cardiology" },
  { name: "Dr. Michael Chen", file: "doc2.jpg", department: "Neurology" },
  { name: "Dr. Emily Rodriguez", file: "doc3.jpg", department: "Pediatrics" },
  { name: "Dr. James Wilson", file: "doc4.jpg", department: "Orthopedics" },
  { name: "Dr. Lisa Thompson", file: "doc5.jpg", department: "Dermatology" },
  { name: "Dr. David Brown", file: "doc6.jpg", department: "Oncology" },
  { name: "Dr. Maria Garcia", file: "doc7.jpg", department: "Radiology" },
  { name: "Dr. Robert Taylor", file: "doc8.jpg", department: "ENT" },
  { name: "Dr. Jennifer Anderson", file: "doc9.jpg", department: "Physical Therapy" },
  { name: "Dr. Christopher Martinez", file: "doc10.jpg", department: "Cardiology" }
];

// Upload image to Cloudinary
const uploadImageToCloudinary = async (imagePath, publicId) => {
  try {
    const result = await cloudinary.v2.uploader.upload(imagePath, {
      public_id: publicId,
      folder: "caresync/doctors",
      transformation: [
        { width: 400, height: 400, crop: "fill", gravity: "face" },
        { quality: "auto", fetch_format: "auto" }
      ]
    });
    
    return {
      public_id: result.public_id,
      url: result.secure_url
    };
  } catch (error) {
    console.error(`❌ Error uploading ${imagePath}:`, error.message);
    return null;
  }
};

// Main upload function
const uploadDoctorImages = async () => {
  console.log("🚀 Starting CareSync Doctor Images Upload to Cloudinary...\n");
  
  const dashboardPublicPath = path.join(__dirname, "../dashboard/public");
  const uploadedImages = [];
  
  for (const doctor of doctorImages) {
    const imagePath = path.join(dashboardPublicPath, doctor.file);
    
    // Check if file exists
    if (!fs.existsSync(imagePath)) {
      console.log(`⚠️  File not found: ${doctor.file}`);
      continue;
    }
    
    console.log(`📤 Uploading ${doctor.name} (${doctor.file})...`);
    
    const publicId = `caresync_doctor_${doctor.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}`;
    const result = await uploadImageToCloudinary(imagePath, publicId);
    
    if (result) {
      uploadedImages.push({
        name: doctor.name,
        department: doctor.department,
        file: doctor.file,
        cloudinary: result
      });
      console.log(`✅ Uploaded: ${doctor.name}`);
      console.log(`   📍 URL: ${result.url}`);
      console.log(`   🆔 Public ID: ${result.public_id}\n`);
    } else {
      console.log(`❌ Failed to upload: ${doctor.name}\n`);
    }
  }
  
  // Generate updated setup data
  console.log("📋 Generated Cloudinary URLs for setup:");
  console.log("=" * 60);
  
  uploadedImages.forEach((image, index) => {
    const email = image.name.toLowerCase().replace(/dr\. /g, "").replace(/ /g, ".") + "@caresync.com";
    console.log(`// ${image.name} - ${image.department}`);
    console.log(`{
  firstName: "${image.name.split(" ")[1]}",
  lastName: "${image.name.split(" ")[2]}",
  email: "${email}",
  phone: "0300123456${(index + 2).toString().padStart(2, '0')}",
  nic: "12345678901${(index + 2).toString().padStart(2, '0')}",
  dob: new Date("${1980 + index}-${(index % 12 + 1).toString().padStart(2, '0')}-${(index % 28 + 1).toString().padStart(2, '0')}"),
  gender: "${index % 2 === 0 ? 'Female' : 'Male'}",
  password: "doctor123",
  role: "Doctor",
  doctorDepartment: "${image.department}",
  docAvatar: {
    public_id: "${image.cloudinary.public_id}",
    url: "${image.cloudinary.url}"
  }
},`);
    console.log("");
  });
  
  console.log("=" * 60);
  console.log(`✅ Successfully uploaded ${uploadedImages.length} images to Cloudinary`);
  console.log("📁 Folder: caresync/doctors");
  console.log("🔗 All images are now available via Cloudinary URLs");
  
  return uploadedImages;
};

// Run the upload
uploadDoctorImages().catch(console.error); 