require('dotenv').config();
const connectDB = require('../config/db');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

const run = async () => {
  await connectDB();

  const existing = await User.findOne({ username: 'admin' });
  if (existing) {
    console.log('⚠️ Admin already exists');
    return process.exit(0);
  }

  const hashed = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin@123', 12);
  await User.create({ username: 'admin', password: hashed, role: 'admin' });
  console.log('✅ Admin created');
  process.exit(0);
};

run();

