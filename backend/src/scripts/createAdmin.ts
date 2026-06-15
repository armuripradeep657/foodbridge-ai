/**
 * One-time Admin Account Seeder
 * Run with ADMIN_EMAIL and ADMIN_PASSWORD set in backend/.env.
 */
import dotenv from 'dotenv';
import path from 'path';
import mongoose from 'mongoose';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const ADMIN_NAME = process.env.ADMIN_NAME || 'FoodBridge Admin';

async function createAdmin() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/foodbridge';

  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD environment variables are required.');
  }

  if (ADMIN_PASSWORD.length < 12) {
    throw new Error('ADMIN_PASSWORD must contain at least 12 characters.');
  }

  console.log('[Seeder] Connecting to MongoDB:', uri);
  await mongoose.connect(uri);

  const { User } = await import('../models/User');
  const existing = await User.findOne({ email: ADMIN_EMAIL });

  if (existing) {
    console.log('[Seeder] Admin account already exists. No changes were made.');
    await mongoose.disconnect();
    return;
  }

  await User.create({
    name: ADMIN_NAME,
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
    role: 'ADMIN',
    isVerified: true,
    trustScore: 100,
    location: { type: 'Point', coordinates: [0, 0] },
  });

  console.log(`[Seeder] Admin account created for ${ADMIN_EMAIL}.`);
  await mongoose.disconnect();
}

createAdmin().catch((err) => {
  console.error('[Seeder] Error:', err.message);
  process.exit(1);
});
