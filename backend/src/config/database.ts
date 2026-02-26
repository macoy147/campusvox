import mongoose from 'mongoose';
import dotenv from 'dotenv';
import dns from 'dns';

dotenv.config();

// Set DNS servers to Google DNS to ensure MongoDB Atlas can be resolved
dns.setServers(['8.8.8.8', '8.8.4.4']);

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/campusvox';

export const connectDatabase = async () => {
  try {
    // Try with custom DNS resolution to bypass local DNS issues
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      family: 4, // Force IPv4
      directConnection: false,
    });
    console.log('✓ MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    console.log('⚠ Continuing without database connection...');
    console.log('\n💡 DNS Resolution Issue Detected:');
    console.log('   Your local DNS cannot resolve MongoDB Atlas hostname.');
    console.log('   Solutions:');
    console.log('   1. Change your DNS to Google DNS (8.8.8.8) or Cloudflare (1.1.1.1)');
    console.log('   2. Try connecting from a different network (mobile hotspot)');
    console.log('   3. Check if your firewall/antivirus is blocking MongoDB');
    console.log('   4. Verify MongoDB Atlas cluster is running at cloud.mongodb.com\n');
  }
};

mongoose.connection.on('error', (err) => {
  console.error('MongoDB error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('MongoDB disconnected');
});

mongoose.connection.on('connected', () => {
  console.log('MongoDB reconnected');
});

export default mongoose;
