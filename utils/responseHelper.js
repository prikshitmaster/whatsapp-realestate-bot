// ============================================================
// 📖 utils/responseHelper.js — COMPLETE VERSION
// ============================================================
// 🧒 This is our PHRASEBOOK with ALL messages in 4 languages!
// ============================================================

const messages = {

  // ── 1. GREETING ──────────────────────────────────────────
  greeting: {
    english: `🏠 *Welcome to DreamHome Real Estate!*

I'm your personal property assistant!

What is your *budget range*?

1️⃣ Under 30 Lakhs
2️⃣ 30 to 50 Lakhs
3️⃣ 50 to 80 Lakhs
4️⃣ Above 80 Lakhs

Reply with a number 1, 2, 3 or 4 👆`,

    hindi: `🏠 *DreamHome Real Estate में स्वागत है!*

मैं आपका प्रॉपर्टी असिस्टेंट हूं!

आपका *बजट* क्या है?

1️⃣ 30 लाख से कम
2️⃣ 30 से 50 लाख
3️⃣ 50 से 80 लाख
4️⃣ 80 लाख से ज़्यादा

1, 2, 3 या 4 लिखें 👆`,

    gujarati: `🏠 *DreamHome Real Estate માં સ્વાગત!*

હું આપનો property assistant છું!

આપનું *budget* શું છે?

1️⃣ 30 લાખ થી ઓછું
2️⃣ 30 થી 50 લાખ
3️⃣ 50 થી 80 લાખ
4️⃣ 80 લાખ થી વધુ

1, 2, 3 અથવા 4 લખો 👆`,

    hinglish: `🏠 *DreamHome Real Estate mein swagat!*

Main aapka property assistant hoon!

Aapka *budget* kya hai?

1️⃣ 30 Lakh se kam
2️⃣ 30 se 50 Lakh
3️⃣ 50 se 80 Lakh
4️⃣ 80 Lakh se zyada

1, 2, 3 ya 4 likhein 👆`
  },

  // ── 2. ASK BUDGET AGAIN ───────────────────────────────────
  // 🧒 Used when user types something other than 1/2/3/4
  askBudgetAgain: {
    english: `Please reply with just a number 😊\n\n1️⃣ Under 30 Lakhs\n2️⃣ 30-50 Lakhs\n3️⃣ 50-80 Lakhs\n4️⃣ Above 80 Lakhs`,
    hindi: `कृपया सिर्फ नंबर भेजें 😊\n\n1️⃣ 30 लाख से कम\n2️⃣ 30-50 लाख\n3️⃣ 50-80 लाख\n4️⃣ 80 लाख से ज़्यादा`,
    gujarati: `ફક્ત number મોકલો 😊\n\n1️⃣ 30 લાખ થી ઓછું\n2️⃣ 30-50 લાખ\n3️⃣ 50-80 લાખ\n4️⃣ 80 લાખ થી વધુ`,
    hinglish: `Sirf number bhejein 😊\n\n1️⃣ 30 Lakh se kam\n2️⃣ 30-50 Lakh\n3️⃣ 50-80 Lakh\n4️⃣ 80 Lakh se zyada`
  },

  // ── 3. ASK PROPERTY TYPE ──────────────────────────────────
  // 🧒 After user picks budget → ask what type of home
  askPropertyType: {
    english: `Great choice! 👍\n\nWhat *type of property* are you looking for?\n\n1️⃣ 2BHK Apartment\n2️⃣ 3BHK Apartment\n3️⃣ Villa / Bungalow\n\nReply 1, 2 or 3`,
    hindi: `बढ़िया! 👍\n\nआप कौन सी *प्रॉपर्टी* चाहते हैं?\n\n1️⃣ 2BHK अपार्टमेंट\n2️⃣ 3BHK अपार्टमेंट\n3️⃣ विला / बंगला\n\n1, 2 या 3 लिखें`,
    gujarati: `સરસ! 👍\n\nકઈ *property* જોઈએ છે?\n\n1️⃣ 2BHK Apartment\n2️⃣ 3BHK Apartment\n3️⃣ Villa / Bungalow\n\n1, 2 અથવા 3 લખો`,
    hinglish: `Badiya! 👍\n\nKaunsi *property* chahiye?\n\n1️⃣ 2BHK Apartment\n2️⃣ 3BHK Apartment\n3️⃣ Villa / Bungalow\n\n1, 2 ya 3 likhein`
  },

  // ── 4. ASK TYPE AGAIN ─────────────────────────────────────
  // 🧒 Used when user types something other than 1/2/3
  askTypeAgain: {
    english: `Please reply 1, 2 or 3 😊\n\n1️⃣ 2BHK\n2️⃣ 3BHK\n3️⃣ Villa`,
    hindi: `1, 2 या 3 लिखें 😊\n\n1️⃣ 2BHK\n2️⃣ 3BHK\n3️⃣ विला`,
    gujarati: `1, 2 અથવા 3 લખો 😊\n\n1️⃣ 2BHK\n2️⃣ 3BHK\n3️⃣ Villa`,
    hinglish: `1, 2 ya 3 likhein 😊\n\n1️⃣ 2BHK\n2️⃣ 3BHK\n3️⃣ Villa`
  },

  // ── 5. NO PROPERTIES FOUND ────────────────────────────────
  // 🧒 Used when no property matches budget + type
  noPropertiesFound: {
    english: `😔 Sorry! No properties found for your criteria right now.\n\nOur team will contact you with new options soon! 🙏`,
    hindi: `😔 माफ़ करें! अभी कोई प्रॉपर्टी नहीं मिली।\n\nहमारी टीम जल्द संपर्क करेगी! 🙏`,
    gujarati: `😔 માફ કરજો! હાલ કોઈ property મળી નહીં.\n\nઅમારી team ટૂંક સમયમાં સંપર્ક કરશે! 🙏`,
    hinglish: `😔 Sorry! Abhi koi property nahi mili.\n\nHamari team jald contact karegi! 🙏`
  },

  // ── 6. REMINDER TO BOOK ───────────────────────────────────
  // 🧒 Remind user to type BOOK after seeing properties
  reminderBook: {
    english: `Would you like to *book a site visit*? 🏠\n\nJust reply *BOOK* to schedule!`,
    hindi: `क्या *साइट विज़िट बुक* करनी है? 🏠\n\n*BOOK* लिखें!`,
    gujarati: `*Site visit book* કરવી છે? 🏠\n\n*BOOK* લખો!`,
    hinglish: `*Site visit book* karni hai? 🏠\n\n*BOOK* likhein!`
  },

  // ── 7. ASK BOOKING DATE ───────────────────────────────────
  // 🧒 After user says BOOK → ask which date
  askBookingDate: {
    english: `🗓️ *Let's book your visit!*\n\nWhat *date* works for you?\n\nExample: 25 April, Tomorrow, This Saturday`,
    hindi: `🗓️ *विज़िट बुक करते हैं!*\n\nकौन सी *तारीख* ठीक रहेगी?\n\nउदाहरण: 25 अप्रैल, कल, इस शनिवार`,
    gujarati: `🗓️ *Visit book કરીએ!*\n\nકઈ *તારીખ* ઠીક રહેશે?\n\nઉદાહરણ: 25 April, આવતીકાલ`,
    hinglish: `🗓️ *Visit book karte hain!*\n\nKaunsi *date* theek rahegi?\n\nExample: 25 April, Kal, Is Saturday`
  },

  // ── 8. ASK BOOKING TIME ───────────────────────────────────
  // 🧒 After user gives date → ask what time
  askBookingTime: {
    english: `⏰ What *time* works best?\n\nExample: 10 AM, 2 PM, 4:30 PM`,
    hindi: `⏰ कौन सा *समय* ठीक रहेगा?\n\nउदाहरण: सुबह 10 बजे, दोपहर 2 बजे`,
    gujarati: `⏰ કયો *સમય* ઠીક રહેશે?\n\nઉદાહરણ: સવારે 10 વાગ્યે, બપોરે 2 વાગ્યે`,
    hinglish: `⏰ Kaun sa *time* theek rahega?\n\nExample: Subah 10 baje, Dopahar 2 baje`
  },

  // ── 9. BOOKING CONFIRMED ──────────────────────────────────
  // 🧒 Final message — booking is done!
  // {{date}} and {{time}} get replaced with actual values
  bookingConfirmed: {
    english: `✅ *Booking Confirmed!* 🎉\n\n📅 Date: {{date}}\n⏰ Time: {{time}}\n\nOur team will call you soon.\nThank you for choosing DreamHome! 🏠`,
    hindi: `✅ *बुकिंग हो गई!* 🎉\n\n📅 तारीख: {{date}}\n⏰ समय: {{time}}\n\nहमारी टीम जल्द कॉल करेगी।\nDreamHome चुनने के लिए धन्यवाद! 🏠`,
    gujarati: `✅ *Booking confirmed!* 🎉\n\n📅 તારીખ: {{date}}\n⏰ સમય: {{time}}\n\nઅમારી team call કરશે.\nDreamHome પસંદ કરવા બદલ આભાર! 🏠`,
    hinglish: `✅ *Booking ho gayi!* 🎉\n\n📅 Date: {{date}}\n⏰ Time: {{time}}\n\nHamari team call karegi.\nShukriya DreamHome choose karne ke liye! 🏠`
  },

  // ── 10. ALREADY BOOKED ────────────────────────────────────
  // 🧒 If user messages AFTER booking is done
  alreadyBooked: {
    english: `✅ Your visit is already booked!\nOur team will contact you soon. 🙏`,
    hindi: `✅ आपकी बुकिंग हो चुकी है!\nटीम जल्द संपर्क करेगी। 🙏`,
    gujarati: `✅ આપની booking થઈ ગઈ છે!\nTeam ટૂંક સમયમાં સંપર્ક કરશે. 🙏`,
    hinglish: `✅ Aapki booking ho chuki hai!\nTeam jald contact karegi. 🙏`
  },

  // ── 11. UNKNOWN ───────────────────────────────────────────
  // 🧒 When we have NO idea what user said
  unknown: {
    english: `I didn't understand that 😊\nSend *Hi* to start again!`,
    hindi: `समझ नहीं आया 😊\n*Hi* भेजकर फिर शुरू करें!`,
    gujarati: `સમજાયું નહીં 😊\n*Hi* મોકલીને ફરી શરૂ કરો!`,
    hinglish: `Samajh nahi aaya 😊\n*Hi* bhej ke fir shuru karein!`
  }

};

// ============================================================
// FUNCTION: getLocalizedMessage
// ============================================================
// 🧒 Gets the right message in the right language
// INPUT:  key = which message, language = which language
// OUTPUT: the message text as a string
// ============================================================
const getLocalizedMessage = (messageKey, language = 'english') => {
  const category = messages[messageKey];

  // 🧒 If key doesn't exist → print error and return fallback
  if (!category) {
    console.error(`❌ Message key not found: "${messageKey}"`);
    return 'How can I help you? 😊';
  }

  // 🧒 Return in requested language, fallback to English
  return category[language] || category['english'];
};

// 🧒 Export so other files can use this
module.exports = { getLocalizedMessage };