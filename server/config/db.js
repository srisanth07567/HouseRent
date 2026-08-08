import mongoose from 'mongoose';
import dns from 'dns';

const connectDB = async () => {
  try {
    // Try connecting with standard DNS first, fallback to Google/Cloudflare DNS if SRV lookup fails
    let conn;
    try {
      conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/house_rent_db');
    } catch (initialErr) {
      dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);
      conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/house_rent_db');
    }
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    return false;
  }
};

export default connectDB;
