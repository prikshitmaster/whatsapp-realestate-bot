// ============================================================
// 📖 config/database.js
// ============================================================
// 🧒 WHAT IS THIS FILE?
// This file CONNECTS our app to MongoDB Atlas
// Like: dialing a phone number to call the filing cabinet!
//
// We call this ONCE when server starts
// Then MongoDB stays connected the whole time
// ============================================================

const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    console.log('📦 Connecting to MongoDB...');

    // 🧒 mongoose.connect = "dial the phone number"
    // process.env.MONGODB_URI = the phone number (from .env)
    const conn = await mongoose.connect(process.env.MONGODB_URI);

    // 🧒 If connected → print success message
    console.log('✅ MongoDB Connected!');
    console.log('📍 Host:', conn.connection.host);
    console.log('🗄️ Database:', conn.connection.name);

  } catch (error) {
    // 🧒 If connection fails → print WHY and stop server
    // Better to crash with clear message than run broken!
    console.error('❌ MongoDB connection failed!');
    console.error('Error:', error.message);
    process.exit(1); // Stop the server
  }
};

module.exports = connectDB;