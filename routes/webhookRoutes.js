// // ============================================================
// // 📖 routes/webhookRoutes.js
// // ============================================================
// // 🧒 WHAT IS THIS FILE?
// // Think of this like a MENU in a restaurant.
// // The menu says: "If you order pizza → go to kitchen A"
// //                "If you order pasta → go to kitchen B"
// //
// // This file says:
// //   "If someone sends a GET request → do this"
// //   "If someone sends a POST request → do this"
// //
// // GET = someone is ASKING for something (like reading a menu)
// // POST = someone is SENDING something (like placing an order)
// // ============================================================

// // "express" gives us a Router — like a traffic controller
// // Router decides: this request goes HERE, that request goes THERE
// const express = require('express');

// // Create a new Router object
// // Think of it like hiring a new traffic controller
// const router = express.Router();

// // ============================================================
// // 🔵 ROUTE 1: GET /webhook
// // ============================================================
// // WHY DO WE NEED THIS?
// // Twilio is suspicious. Before it trusts your server,
// // it sends a "verification knock" to check if you're real.
// // It's like: "Is anyone home? Say the magic word!"
// //
// // Twilio sends: GET /webhook?hub.verify_token=YOUR_SECRET&hub.challenge=12345
// // We must reply with: 12345 (the challenge number)
// // If we do → Twilio says "OK I trust you!"
// // ============================================================
// router.get('/', (req, res) => {
//   // 🧒 "req" = the request = the message that came IN
//   // 🧒 "res" = the response = our reply going OUT

//   console.log('🔔 Twilio is knocking to verify our webhook!');
//   console.log('Query params received:', req.query);

//   // For now, just say "Hello! I am alive!"
//   // We'll add real Twilio verification logic later
//   res.status(200).send('Webhook is alive! 👋');
// });

// // ============================================================
// // 🟢 ROUTE 2: POST /webhook
// // ============================================================
// // WHY DO WE NEED THIS?
// // When a real person sends a WhatsApp message,
// // Twilio packages that message into a POST request
// // and delivers it to THIS route.
// //
// // It's like: WhatsApp user types "Hello"
// //            → Twilio wraps it in an envelope
// //            → Delivers it to POST /webhook
// //            → We open the envelope and read it
// // ============================================================
// router.post('/', (req, res) => {
//   // req.body = the contents of the envelope (the message data)
//   // Twilio sends many fields, but we care about 2:

//   // "Body" = the actual text the user typed
//   // Example: "Hello, I want a 2BHK"
//   const userMessage = req.body.Body;

//   // "From" = the user's WhatsApp phone number
//   // Example: "whatsapp:+919876543210"
//   const userPhone = req.body.From;

//   // 🧒 Let's print it so we can SEE it in our terminal
//   console.log('📱 New WhatsApp message received!');
//   console.log('From:', userPhone);
//   console.log('Message:', userMessage);

//   // ── TEMPORARY REPLY ─────────────────────────────────────
//   // Right now we're just sending back a simple text reply.
//   // Later, this will go through our AI and chat flow engine.
//   //
//   // Twilio expects a SPECIFIC format called "TwiML"
//   // TwiML = Twilio Markup Language (like HTML but for Twilio)
//   // It's just a small piece of XML text.
//   // ─────────────────────────────────────────────────────────

//   // Tell the browser/Twilio: "I'm sending back XML format"
//   res.set('Content-Type', 'text/xml');

//   // Send back TwiML — the Twilio language for replies
//   // <Response> = wrapper (like a envelope for our reply)
//   // <Message> = the actual text we want to send back
//   res.send(`
//     <Response>
//       <Message>
//         🏠 Hello! Welcome to Real Estate Bot!
//         You said: "${userMessage}"
//         We will help you find your dream home! 
//       </Message>
//     </Response>
//   `);
// });

// // ============================================================
// // EXPORT this router so app.js can USE it
// // Think of it like: "make this available to the outside world"
// // ============================================================
// module.exports = router;
// ============================================================
// 📖 routes/webhookRoutes.js — UPDATED WITH AI
// ============================================================
// 🧒 WHAT'S NEW?
// Before: we just echoed back whatever user said
// Now: we send message to Grok AI → detect language → reply smart!
// ============================================================

const express = require('express');
const router = express.Router();

// Import our AI brain service
const { detectLanguageAndIntent } = require('../services/aiService');

// Import our multilingual message helper
const { getLocalizedMessage } = require('../utils/responseHelper');

// ── GET: Webhook Verification ─────────────────────────────
router.get('/', (req, res) => {
  console.log('🔔 Webhook verification ping received');
  res.status(200).send('Webhook alive! 👋');
});

// ── POST: Receive WhatsApp Messages ──────────────────────
// "async" means this function can WAIT for things
// Like: "wait for AI to reply before continuing"
router.post('/', async (req, res) => {
  try {
    // Extract message details from Twilio's request
    const userMessage = req.body.Body;
    const userPhone = req.body.From;

    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📱 New WhatsApp message!');
    console.log('From:', userPhone);
    console.log('Message:', userMessage);

    // ── STEP 1: SEND TO AI FOR ANALYSIS ─────────────────
    // await = "wait here until AI responds, then continue"
    // Like: "wait for the translator to finish, then speak"
    const aiAnalysis = await detectLanguageAndIntent(userMessage);

    console.log('🤖 AI detected:');
    console.log('  Language:', aiAnalysis.language);
    console.log('  Intent:', aiAnalysis.intent);
    console.log('  Confidence:', aiAnalysis.confidence);
    console.log('  Extracted:', aiAnalysis.extractedInfo);

    // ── STEP 2: DECIDE REPLY BASED ON INTENT ────────────
    let replyMessage = '';

    // If user said hello/hi/namaste → send greeting
    if (aiAnalysis.intent === 'greeting') {
      replyMessage = getLocalizedMessage('greeting', aiAnalysis.language);
    }
    // For everything else right now → ask them to clarify
    else {
      replyMessage = getLocalizedMessage('unknown', aiAnalysis.language);
    }

    // TODO: Add more intent handlers in Step 4 (chat flow engine)
    // This is where we'll add: property_search, budget_response, etc.

    console.log('📤 Sending reply in:', aiAnalysis.language);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

    // ── STEP 3: SEND REPLY VIA TWIML ────────────────────
    res.set('Content-Type', 'text/xml');
    res.send(`
      <Response>
        <Message>${replyMessage}</Message>
      </Response>
    `);

  } catch (error) {
    // If ANYTHING crashes → don't leave user hanging!
    console.error('❌ Webhook error:', error.message);

    // Send a safe fallback reply
    res.set('Content-Type', 'text/xml');
    res.send(`
      <Response>
        <Message>Sorry, I had a small hiccup! Please try again. 🙏</Message>
      </Response>
    `);
  }
});

module.exports = router;