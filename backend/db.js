import mongoose from 'mongoose';

let cachedConnection = null;

const connectDB = async () => {
  if (cachedConnection) {
    return cachedConnection;
  }

  try {
    cachedConnection = await mongoose.connect(
      process.env.MONGO_URI || 'mongodb://localhost:27017/gofood'
    );

    const conn = cachedConnection;
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    cachedConnection = null;
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
