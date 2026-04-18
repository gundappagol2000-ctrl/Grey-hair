/**
 * GreyHair.in — Admin Seed Script
 * Run: npm run seed:admin
 * Creates the first admin user from .env values
 */

require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const User = require('../models/User');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/greyhair';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@greyhair.in';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin@GreyHair2025';
const ADMIN_NAME = process.env.ADMIN_NAME || 'Abhishek G';

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');

    const existing = await User.findOne({ email: ADMIN_EMAIL });
    if (existing) {
      console.log(`⚠️  Admin already exists: ${ADMIN_EMAIL}`);
      if (existing.role !== 'admin') {
        await User.findByIdAndUpdate(existing._id, { role: 'admin' });
        console.log('✅ Promoted existing user to admin');
      }
      process.exit(0);
    }

    const admin = await User.create({
      name: ADMIN_NAME,
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      role: 'admin',
    });

    console.log('✅ Admin created successfully!');
    console.log('   Name  :', admin.name);
    console.log('   Email :', admin.email);
    console.log('   Role  :', admin.role);
    console.log('\n👉 Login at http://localhost:3000/login');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
}

seed();
