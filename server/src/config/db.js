import mongoose from 'mongoose';
import { env } from './env.js';

let listenersRegistered = false;

const registerConnectionListeners = () => {
  if (listenersRegistered) return;
  listenersRegistered = true;

  mongoose.connection.on('connected', () => {
    console.log('[db] Connected to MongoDB Atlas');
  });

  mongoose.connection.on('error', (err) => {
    console.error('[db] MongoDB connection error:', err.message);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('[db] MongoDB disconnected');
  });
};

export const connectDB = async () => {
  if (!env.mongodbUri) {
    console.warn(
      '[db] MONGODB_URI is not set. Skipping database connection during local bootstrap.'
    );
    return null;
  }

  registerConnectionListeners();

  return mongoose.connect(env.mongodbUri, {
    serverSelectionTimeoutMS: 10000,
    // Prefer IPv4 so ISP DNS64/NAT64 gateways do not mismatch Atlas IPv4 allowlists
    family: 4,
  });
};

export const disconnectDB = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
};

export const getDbStatus = () => {
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };
  return states[mongoose.connection.readyState] || 'unknown';
};
