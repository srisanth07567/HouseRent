import mongoose from 'mongoose';
import dns from 'dns';

// Fix Windows DNS SRV lookup issues for MongoDB Atlas
try {
  dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);
} catch (e) {
  // Ignore if custom DNS fails
}

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/house_rent_db');
    console.log(`MongoDB Connected`);
  } catch (error) {
    console.error(`MongoDB Connection Error:`);
    console.log('Server is running, waiting for valid MONGO_URI in .env...');
  }
};

export default connectDB;
