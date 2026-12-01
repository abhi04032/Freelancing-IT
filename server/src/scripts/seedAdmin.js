import bcrypt from 'bcryptjs';
import { connectDB, disconnectDB } from '../config/db.js';
import { getEnv } from '../config/env.js';
import Admin from '../models/Admin.js';

const seedAdmin = async () => {
  const { mongodbUri } = getEnv();
  const name = (process.env.ADMIN_SEED_NAME || '').trim();
  const email = (process.env.ADMIN_SEED_EMAIL || '').trim().toLowerCase();
  const password = process.env.ADMIN_SEED_PASSWORD || '';

  if (!mongodbUri) {
    throw new Error('MONGODB_URI must be configured before seeding an admin.');
  }
  if (!name || !email || !password) {
    throw new Error(
      'ADMIN_SEED_NAME, ADMIN_SEED_EMAIL, and ADMIN_SEED_PASSWORD environment variables are required.'
    );
  }
  if (password.length < 12) {
    throw new Error('ADMIN_SEED_PASSWORD must be at least 12 characters long.');
  }

  await connectDB();

  try {
    const passwordHash = await bcrypt.hash(password, 12);
    const existing = await Admin.findOne({ email });

    if (existing) {
      existing.name = name;
      existing.passwordHash = passwordHash;
      existing.role = 'super_admin';
      existing.isActive = true;
      await existing.save();
      console.log(`[seed] Updated existing admin account: ${email}`);
    } else {
      await Admin.create({
        name,
        email,
        passwordHash,
        role: 'super_admin',
        isActive: true,
      });
      console.log(`[seed] Created initial admin account: ${email}`);
    }
  } finally {
    await disconnectDB();
  }
};

seedAdmin().catch((error) => {
  console.error('[seed] Admin seed failed:', error.message);
  process.exit(1);
});
