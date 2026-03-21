import mongoose from 'mongoose';

let cachedConnection = null;
let connectionPromise = null;
let lastConnectionError = null;

const connectDB = async () => {
  if (cachedConnection) {
    return cachedConnection;
  }

  if (connectionPromise) {
    return connectionPromise;
  }

  const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/gofood';

  connectionPromise = mongoose
    .connect(mongoUri)
    .then((conn) => {
      cachedConnection = conn;
      lastConnectionError = null;
      console.log(`MongoDB Connected: ${conn.connection.host}`);
      return conn;
    })
    .catch((error) => {
      cachedConnection = null;
      lastConnectionError = error;
      console.error(`MongoDB unavailable, using demo data fallback: ${error.message}`);
      return null;
    })
    .finally(() => {
      connectionPromise = null;
    });

  return connectionPromise;
};

export const getDatabaseStatus = () => ({
  connected: Boolean(cachedConnection),
  error: lastConnectionError?.message ?? null,
});

export default connectDB;
