import mongoose from 'mongoose';
import app from './app.js';
import { env, validateProductionEnv } from './config/env.js';
import { connectDB, disconnectDB } from './config/db.js';
import Admin from './models/Admin.js';

let server;
let shuttingDown = false;

const startServer = async () => {
  try {
    console.log(
      `[server] Starting API service (NODE_ENV=${env.nodeEnv}, PORT=${env.port})...`
    );
    validateProductionEnv();
    await connectDB();

    if (mongoose.connection.readyState === 1) {
      const adminCount = await Admin.countDocuments();
      console.info('[db-diag] MongoDB runtime target', {
        dbName: mongoose.connection.name,
        host: mongoose.connection.host,
        adminCollection: Admin.collection.name,
        adminCount,
      });
    }

    server = app.listen(env.port, '0.0.0.0', () => {
      console.log(
        `[server] Independent IT Career Support API listening on 0.0.0.0:${env.port} (${env.nodeEnv})`
      );
    });
  } catch (error) {
    console.error('[server] Startup failed:', error.message);
    process.exit(1);
  }
};

const shutdown = async (signal) => {
  if (shuttingDown) return;
  shuttingDown = true;

  console.log(`[server] Received ${signal}. Shutting down gracefully...`);

  const forceExitTimer = setTimeout(() => {
    console.error('[server] Forced shutdown after 10s timeout.');
    process.exit(1);
  }, 10000);
  forceExitTimer.unref();

  if (server) {
    server.close(async () => {
      await disconnectDB();
      clearTimeout(forceExitTimer);
      process.exit(0);
    });
  } else {
    await disconnectDB();
    clearTimeout(forceExitTimer);
    process.exit(0);
  }
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

startServer();
