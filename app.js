// // ============================================================
// // 📖 app.js — MAIN SERVER FILE (CLEAN VERSION)
// // ============================================================
// // 🧒 WHAT IS THIS?
// // This is the HEART of our app.
// // It starts the server and connects all the pieces together.
// // ============================================================

// // 🧒 Load our secret diary (.env file)
// require('dotenv').config();

// // 🧒 Import Express — our web server tool
// const express = require('express');

// // 🧒 Import our webhook routes (the "waiter")
// const webhookRoutes = require('./routes/webhookRoutes');

// // 🧒 Create the Express app
// const app = express();

// // ── MIDDLEWARE ───────────────────────────────────────────────
// // 🧒 These run on EVERY request before it reaches our code
// // Like a security guard who checks everyone at the door

// // Reads JSON data from requests
// app.use(express.json());

// // Reads form data (Twilio sends data in this format)
// app.use(express.urlencoded({ extended: false }));

// // ── ROUTES ───────────────────────────────────────────────────
// // 🧒 Connect our webhook routes
// // All requests to /webhook → go to webhookRoutess
// app.use('/webhook', webhookRoutes);

// // 🧒 Home route — just to check server is alive
// app.get('/', (req, res) => {
//   res.send('🏠 WhatsApp Real Estate Bot is RUNNING!');
// });

// // ── START SERVER ─────────────────────────────────────────────
// const PORT = process.env.PORT || 3000;

// app.listen(PORT, () => {
//   console.log('=========================================');
//   console.log(`🚀 Server is LIVE on port ${PORT}`);
//   console.log(`🌐 Visit: http://localhost:${PORT}`);
//   console.log(`📲 Webhook: http://localhost:${PORT}/webhook`);
//   console.log('=========================================');
// });

// ============================================================
// 📖 app.js — WITH DATABASE CONNECTION
// ============================================================
require('dotenv').config();
const express = require('express');

// 🧒 Import our database connector
const connectDB = require('./config/database');

const webhookRoutes = require('./routes/webhookRoutes');

const app = express();

// ── CONNECT TO DATABASE FIRST ────────────────────────────
// 🧒 Like: turn on the filing cabinet BEFORE opening the shop!
connectDB();

// ── MIDDLEWARE ───────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// ── ROUTES ───────────────────────────────────────────────
app.use('/webhook', webhookRoutes);

app.get('/', (req, res) => {
  res.send('🏠 WhatsApp Real Estate Bot is RUNNING!');
});

// ── START SERVER ─────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('=========================================');
  console.log(`🚀 Server is LIVE on port ${PORT}`);
  console.log(`🌐 Visit: http://localhost:${PORT}`);
  console.log('=========================================');
});