// ============================================================
// 📖 services/flowService.js — SMART AI VERSION
// ============================================================
// 🧒 WHAT'S NEW?
// Before: rigid menu — press 1, 2, 3 only
// Now: understands NATURAL language!
// "mujhe 30 lakh mein 2BHK chahiye" → directly shows properties!
// ============================================================

const { detectLanguageAndIntent } = require('./aiService');
const { getLocalizedMessage } = require('../utils/responseHelper');
const properties = require('../data/properties.json');
const User = require('../models/User');
const Lead = require('../models/Lead');
const Booking = require('../models/Booking');

// 🧒 Memory notebook
const userSessions = {};

const STEPS = {
  NEW: 'NEW',
  ASK_BUDGET: 'ASK_BUDGET',
  ASK_TYPE: 'ASK_TYPE',
  SHOW_PROPERTIES: 'SHOW_PROPERTIES',
  BOOKING_DATE: 'BOOKING_DATE',
  BOOKING_TIME: 'BOOKING_TIME',
  DONE: 'DONE'
};

const BUDGET_OPTIONS = {
  '1': { label: 'Under 30 Lakhs', min: 0, max: 3000000 },
  '2': { label: '30-50 Lakhs', min: 3000000, max: 5000000 },
  '3': { label: '50-80 Lakhs', min: 5000000, max: 8000000 },
  '4': { label: 'Above 80 Lakhs', min: 8000000, max: 999999999 }
};

const TYPE_OPTIONS = {
  '1': '2BHK',
  '2': '3BHK',
  '3': 'Villa'
};

// ============================================================
// 🧠 NEW HELPER: extractBudgetFromAI
// ============================================================
// 🧒 WHAT DOES THIS DO?
// When user says "30 lakh" or "50 lakh budget hai"
// This function converts it to our budget option!
// Like a translator that converts human money talk to our system
// ============================================================
const extractBudgetFromAI = (aiExtracted, userMessage) => {
  // 🧒 First check if user pressed a number (old way still works!)
  const trimmed = String(userMessage).trim();
  if (BUDGET_OPTIONS[trimmed]) {
    return BUDGET_OPTIONS[trimmed];
  }

  // 🧒 Now try to understand natural language budget
  const msg = userMessage.toLowerCase();

  // Extract numbers from message
  // Like: "30 lakh" → 30, "1.5 crore" → 150
  const lakhMatch = msg.match(/(\d+\.?\d*)\s*lakh/i);
  const croreMatch = msg.match(/(\d+\.?\d*)\s*crore/i);

  let budgetInRupees = 0;

  if (croreMatch) {
    // 🧒 1 crore = 100 lakh
    budgetInRupees = parseFloat(croreMatch[1]) * 10000000;
  } else if (lakhMatch) {
    budgetInRupees = parseFloat(lakhMatch[1]) * 100000;
  }

  // 🧒 Also check AI extracted budget
  if (!budgetInRupees && aiExtracted?.budget) {
    const aiBudget = aiExtracted.budget.toLowerCase();
    const aiLakh = aiBudget.match(/(\d+)/);
    if (aiLakh) {
      budgetInRupees = parseFloat(aiLakh[1]) * 100000;
    }
  }

  // 🧒 Match to our budget ranges
  if (budgetInRupees > 0) {
    if (budgetInRupees <= 3000000) return BUDGET_OPTIONS['1'];
    if (budgetInRupees <= 5000000) return BUDGET_OPTIONS['2'];
    if (budgetInRupees <= 8000000) return BUDGET_OPTIONS['3'];
    return BUDGET_OPTIONS['4'];
  }

  // 🧒 Check keywords for rough budget
  if (msg.includes('sasta') || msg.includes('cheap') || msg.includes('low budget')) {
    return BUDGET_OPTIONS['1'];
  }
  if (msg.includes('crore') || msg.includes('luxury') || msg.includes('premium')) {
    return BUDGET_OPTIONS['4'];
  }

  return null; // 🧒 Could not detect budget
};

// ============================================================
// 🧠 NEW HELPER: extractPropertyTypeFromAI
// ============================================================
// 🧒 Understands natural property type mentions
// "2BHK", "do bedroom", "teen bhk", "villa" etc.
// ============================================================
const extractPropertyTypeFromAI = (aiExtracted, userMessage) => {
  // 🧒 First check number press (old way)
  const trimmed = String(userMessage).trim();
  if (TYPE_OPTIONS[trimmed]) {
    return TYPE_OPTIONS[trimmed];
  }

  const msg = userMessage.toLowerCase();

  // 🧒 Check AI extracted property type first
  if (aiExtracted?.propertyType) {
    const aiType = aiExtracted.propertyType.toUpperCase();
    if (aiType.includes('2BHK') || aiType.includes('2 BHK')) return '2BHK';
    if (aiType.includes('3BHK') || aiType.includes('3 BHK')) return '3BHK';
    if (aiType.includes('VILLA') || aiType.includes('BUNGALOW')) return 'Villa';
  }

  // 🧒 Check message directly
  if (msg.includes('2bhk') || msg.includes('2 bhk') ||
      msg.includes('do bhk') || msg.includes('2bedroom') ||
      msg.includes('two bhk') || msg.includes('2 bedroom')) {
    return '2BHK';
  }
  if (msg.includes('3bhk') || msg.includes('3 bhk') ||
      msg.includes('teen bhk') || msg.includes('3bedroom') ||
      msg.includes('three bhk') || msg.includes('3 bedroom')) {
    return '3BHK';
  }
  if (msg.includes('villa') || msg.includes('bungalow') ||
      msg.includes('bangla') || msg.includes('independent')) {
    return 'Villa';
  }

  return null; // 🧒 Could not detect type
};

// ============================================================
// 🔧 getUserSession — With MongoDB
// ============================================================
const getUserSession = async (userPhone) => {
  if (userSessions[userPhone]) {
    return userSessions[userPhone];
  }

  let user = await User.findOne({ phone: userPhone });

  if (!user) {
    user = await User.create({
      phone: userPhone,
      language: 'english',
      currentStep: STEPS.NEW
    });
    console.log('🆕 New user in MongoDB:', userPhone);
  } else {
    console.log('👋 Returning user from MongoDB:', userPhone);
  }

  userSessions[userPhone] = {
    step: user.currentStep || STEPS.NEW,
    language: user.language || 'english',
    budget: user.budget || null,
    propertyType: user.propertyType || null,
    matchedProperties: [],
    bookingDate: null,
    bookingTime: null,
    phone: userPhone,
    dbId: user._id
  };

  return userSessions[userPhone];
};

// ============================================================
// 🔧 findMatchingProperties
// ============================================================
const findMatchingProperties = (budget, propertyType) => {
  const matches = properties.filter(p =>
    p.minPrice <= budget.max &&
    p.maxPrice >= budget.min &&
    p.type === propertyType
  );
  console.log(`🔍 Found ${matches.length} properties: ${propertyType} in ${budget.label}`);
  return matches.slice(0, 3);
};

// ============================================================
// 🔧 formatPropertyMessage
// ============================================================
const formatPropertyMessage = (props, language) => {
  const headers = {
    english: '🏠 *Here are your matching properties:*\n\n',
    hindi: '🏠 *आपके लिए प्रॉपर्टीज़:*\n\n',
    gujarati: '🏠 *આપ માટે properties:*\n\n',
    hinglish: '🏠 *Aapke liye properties:*\n\n'
  };

  let msg = headers[language] || headers['english'];

  props.forEach((p, i) => {
    msg += `*${i + 1}. ${p.name}*\n`;
    msg += `📍 ${p.location}\n`;
    msg += `🏠 ${p.type}\n`;
    msg += `💰 ${p.priceRange}\n`;
    msg += `✨ ${p.amenities.join(', ')}\n`;
    msg += `🔗 ${p.link}\n\n`;
  });

  msg += `Reply *BOOK* to schedule a site visit! 📅`;
  return msg;
};

// ============================================================
// 🎯 MAIN FUNCTION: processMessage — SMART VERSION
// ============================================================
const processMessage = async (userPhone, userMessage) => {

  if (!userMessage || !userPhone) {
    return 'Hello! Send Hi to start! 👋';
  }

  const session = await getUserSession(userPhone);

  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('👤 Phone:', userPhone);
  console.log('💬 Message:', userMessage);
  console.log('📍 Step:', session.step);

  // 🧒 Ask AI to understand the message
  const ai = await detectLanguageAndIntent(userMessage);
  console.log('🤖 AI:', ai);

  if (ai.language) session.language = ai.language;
  const lang = session.language;

  // ============================================================
  // 🧠 SMART DETECTION — Check if user gave us info naturally
  // 🧒 Like: "mujhe 30 lakh mein 2BHK chahiye"
  // AI extracts: budget=30lakh, type=2BHK
  // We use that to SKIP steps!
  // ============================================================
  const detectedBudget = extractBudgetFromAI(ai.extractedInfo, userMessage);
  const detectedType = extractPropertyTypeFromAI(ai.extractedInfo, userMessage);

  console.log('💰 Detected Budget:', detectedBudget?.label || 'none');
  console.log('🏠 Detected Type:', detectedType || 'none');

  // ── GREETING or NEW USER ──────────────────────────────────
  if (session.step === STEPS.NEW || ai.intent === 'greeting') {

    // 🧒 SMART: Did they give budget AND type in first message?
    // Like: "Hi! Mujhe 40 lakh mein 2BHK chahiye"
    if (detectedBudget && detectedType) {
      console.log('🚀 Smart skip! User gave budget + type in greeting!');
      session.budget = detectedBudget;
      session.propertyType = detectedType;

      const matched = findMatchingProperties(detectedBudget, detectedType);
      session.matchedProperties = matched;
      session.step = STEPS.SHOW_PROPERTIES;

      await updateUserInDB(session, STEPS.SHOW_PROPERTIES, lang);

      if (matched.length === 0) {
        return getLocalizedMessage('noPropertiesFound', lang);
      }
      return formatPropertyMessage(matched, lang);
    }

    // 🧒 Did they give ONLY budget?
    if (detectedBudget && !detectedType) {
      session.budget = detectedBudget;
      session.step = STEPS.ASK_TYPE;
      await updateUserInDB(session, STEPS.ASK_TYPE, lang);
      return getLocalizedMessage('askPropertyType', lang);
    }

    // 🧒 Normal greeting → ask budget
    session.step = STEPS.ASK_BUDGET;
    await updateUserInDB(session, STEPS.ASK_BUDGET, lang);
    return getLocalizedMessage('greeting', lang);
  }

  // ── WAITING FOR BUDGET ────────────────────────────────────
  if (session.step === STEPS.ASK_BUDGET) {

    const budget = detectedBudget;
    if (!budget) {
      return getLocalizedMessage('askBudgetAgain', lang);
    }

    session.budget = budget;

    // 🧒 SMART: Did they also mention property type?
    if (detectedType) {
      console.log('🚀 Smart! Got budget + type together!');
      session.propertyType = detectedType;
      const matched = findMatchingProperties(budget, detectedType);
      session.matchedProperties = matched;
      session.step = STEPS.SHOW_PROPERTIES;

      await saveLead(session, lang);
      await updateUserInDB(session, STEPS.SHOW_PROPERTIES, lang);

      if (matched.length === 0) {
        return getLocalizedMessage('noPropertiesFound', lang);
      }
      return formatPropertyMessage(matched, lang);
    }

    session.step = STEPS.ASK_TYPE;
    await saveLead(session, lang);
    await updateUserInDB(session, STEPS.ASK_TYPE, lang);
    return getLocalizedMessage('askPropertyType', lang);
  }

  // ── WAITING FOR PROPERTY TYPE ─────────────────────────────
  if (session.step === STEPS.ASK_TYPE) {

    const propType = detectedType;
    if (!propType) {
      return getLocalizedMessage('askTypeAgain', lang);
    }

    session.propertyType = propType;
    const matched = findMatchingProperties(session.budget, propType);
    session.matchedProperties = matched;
    session.step = STEPS.SHOW_PROPERTIES;

    await updateUserInDB(session, STEPS.SHOW_PROPERTIES, lang);

    if (matched.length === 0) {
      return getLocalizedMessage('noPropertiesFound', lang);
    }
    return formatPropertyMessage(matched, lang);
  }

  // ── SHOW PROPERTIES — WAITING FOR BOOK ───────────────────
  if (session.step === STEPS.SHOW_PROPERTIES) {
    const msgLower = String(userMessage).toLowerCase();
    const wantsBook =
      msgLower.includes('book') ||
      msgLower.includes('visit') ||
      msgLower.includes('buk') ||
      msgLower.includes('dekhna') ||
      msgLower.includes('aana') ||
      ai.intent === 'booking_request' ||
      ai.intent === 'confirmation';

    if (wantsBook) {
      session.step = STEPS.BOOKING_DATE;
      await updateUserInDB(session, STEPS.BOOKING_DATE, lang);
      return getLocalizedMessage('askBookingDate', lang);
    }

    // 🧒 Maybe they want different properties?
    if (detectedBudget || detectedType) {
      if (detectedBudget) session.budget = detectedBudget;
      if (detectedType) session.propertyType = detectedType;

      if (session.budget && session.propertyType) {
        const matched = findMatchingProperties(session.budget, session.propertyType);
        session.matchedProperties = matched;
        if (matched.length > 0) {
          return formatPropertyMessage(matched, lang);
        }
      }
    }

    return getLocalizedMessage('reminderBook', lang);
  }

  // ── WAITING FOR DATE ──────────────────────────────────────
  if (session.step === STEPS.BOOKING_DATE) {
    session.bookingDate = String(userMessage).trim();
    session.step = STEPS.BOOKING_TIME;
    await updateUserInDB(session, STEPS.BOOKING_TIME, lang);
    return getLocalizedMessage('askBookingTime', lang);
  }

  // ── WAITING FOR TIME ──────────────────────────────────────
  if (session.step === STEPS.BOOKING_TIME) {
    session.bookingTime = String(userMessage).trim();
    session.step = STEPS.DONE;

    await saveBooking(session);

    return getLocalizedMessage('bookingConfirmed', lang)
      .replace('{{date}}', session.bookingDate)
      .replace('{{time}}', session.bookingTime);
  }

  // ── DONE ──────────────────────────────────────────────────
  if (session.step === STEPS.DONE) {
    return getLocalizedMessage('alreadyBooked', lang);
  }

  return getLocalizedMessage('unknown', lang);
};

// ============================================================
// 🔧 DB HELPER FUNCTIONS (keep processMessage clean!)
// ============================================================

// 🧒 Update user step in MongoDB
const updateUserInDB = async (session, step, lang) => {
  try {
    await User.findByIdAndUpdate(session.dbId, {
      currentStep: step,
      language: lang,
      budget: session.budget,
      propertyType: session.propertyType
    });
  } catch (e) {
    console.error('❌ User update error:', e.message);
  }
};

// 🧒 Save/update lead in MongoDB
const saveLead = async (session, lang) => {
  try {
    await Lead.findOneAndUpdate(
      { phone: session.phone },
      {
        userId: session.dbId,
        phone: session.phone,
        budget: session.budget?.label,
        propertyType: session.propertyType,
        language: lang,
        status: 'qualified'
      },
      { upsert: true, new: true }
    );
    console.log('📋 Lead saved!');
  } catch (e) {
    console.error('❌ Lead save error:', e.message);
  }
};

// 🧒 Save booking in MongoDB
const saveBooking = async (session) => {
  try {
    const booking = await Booking.create({
      userId: session.dbId,
      phone: session.phone,
      propertyId: session.matchedProperties[0]?.id || null,
      propertyName: session.matchedProperties[0]?.name || 'Not specified',
      visitDate: session.bookingDate,
      visitTime: session.bookingTime,
      status: 'confirmed'
    });
    console.log('📅 Booking saved! ID:', booking._id);

    await Lead.findOneAndUpdate(
      { phone: session.phone },
      { status: 'booked' }
    );

    await User.findByIdAndUpdate(session.dbId, {
      currentStep: STEPS.DONE
    });

  } catch (e) {
    console.error('❌ Booking save error:', e.message);
  }
};

module.exports = { processMessage };