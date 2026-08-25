import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/imperialstay_db');
    console.log(`[MongoDB] Database Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[MongoDB Error] Connection Failed: ${error.message}`);
    // Process exit on fatal DB failure if not in test
    if (process.env.NODE_ENV === 'production') {
      process.exit(1);
    }
  }
};
