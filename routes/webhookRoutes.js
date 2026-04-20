// ============================================================
// 📖 routes/webhookRoutes.js — FIXED VERSION
// ============================================================
const express = require('express');
const router = express.Router();
const { processMessage } = require('../services/flowService');

// ── GET: Verification ─────────────────────────────────────
router.get('/', (req, res) => {
  res.status(200).send('Webhook alive! 👋');
});

// ── POST: Receive WhatsApp Messages ──────────────────────
router.post('/', async (req, res) => {

  // 🧒 FIRST THING — check if message exists
  // Twilio sends empty "status" pings — we must ignore them!
  // Like: ignoring a missed call notification vs real call
  const userMessage = req.body.Body;
  const userPhone = req.body.From;

  // 🧒 If no message body → just send empty response and stop
  if (!userMessage || userMessage === 'undefined' || !userPhone) {
    console.log('⚠️ Empty Twilio ping — ignoring silently');
    res.set('Content-Type', 'text/xml');
    return res.send('<Response></Response>');
  }

  console.log('\n📱 Real WhatsApp message!');
  console.log('From:', userPhone);
  console.log('Message:', userMessage);

  try {
    const replyMessage = await processMessage(userPhone, userMessage);

    res.set('Content-Type', 'text/xml');
    return res.send(`
      <Response>
        <Message>${replyMessage}</Message>
      </Response>
    `);

  } catch (error) {
    console.error('❌ Webhook error:', error.message);
    res.set('Content-Type', 'text/xml');
    return res.send(`
      <Response>
        <Message>Sorry, please try again! 🙏</Message>
      </Response>
    `);
  }
});

module.exports = router;