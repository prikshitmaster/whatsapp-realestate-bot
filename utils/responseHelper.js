// ============================================================
// 📖 utils/responseHelper.js
// ============================================================
// 🧒 WHAT IS THIS FILE?
// A helper file that stores all our reply TEMPLATES
// in different languages (English, Hindi, Gujarati)
//
// Think of it like a PHRASEBOOK 📚
// Instead of writing replies everywhere in the code,
// we keep them ALL here in one place.
//
// WHY? Because if we want to change a greeting message,
// we change it in ONE place — not hunt through 20 files!
// ============================================================

// ── MULTILINGUAL MESSAGES ────────────────────────────────────
// All our bot messages in 3 languages
// Each key = a situation, each value = the message to send
// ─────────────────────────────────────────────────────────────
const messages = {

  // ── GREETING MESSAGES ──────────────────────────────
  greeting: {
    english: `🏠 *Welcome to DreamHome Real Estate!*

I'm your personal property assistant. I'll help you find your perfect home!

To get started, what's your *budget range*?

1️⃣ Under 30 Lakhs
2️⃣ 30-50 Lakhs  
3️⃣ 50-80 Lakhs
4️⃣ Above 80 Lakhs

Just reply with a number! 👆`,

    hindi: `🏠 *DreamHome Real Estate में आपका स्वागत है!*

मैं आपका पर्सनल प्रॉपर्टी असिस्टेंट हूं। आपको परफेक्ट घर खोजने में मदद करूंगा!

शुरू करने के लिए, आपका *बजट* क्या है?

1️⃣ 30 लाख से कम
2️⃣ 30-50 लाख
3️⃣ 50-80 लाख
4️⃣ 80 लाख से ज़्यादा

बस नंबर भेजें! 👆`,

    gujarati: `🏠 *DreamHome Real Estate માં આપનું સ્વાગત છે!*

હું આપનો personal property assistant છું. આપને perfect ઘર શોધવામાં મદદ કરીશ!

શરૂ કરવા માટે, આપનું *budget* શું છે?

1️⃣ 30 લાખ થી ઓછું
2️⃣ 30-50 લાખ
3️⃣ 50-80 લાખ
4️⃣ 80 લાખ થી વધુ

ફક્ત નંબર મોકલો! 👆`,

    hinglish: `🏠 *DreamHome Real Estate mein aapka swagat hai!*

Main aapka personal property assistant hoon. Aapko perfect ghar dhundne mein help karunga!

Shuru karne ke liye, aapka *budget* kya hai?

1️⃣ 30 Lakh se kam
2️⃣ 30-50 Lakh
3️⃣ 50-80 Lakh
4️⃣ 80 Lakh se zyada

Bas number bhejein! 👆`
  },

  // ── UNKNOWN INTENT MESSAGES ─────────────────────────
  unknown: {
    english: `I didn't quite understand that. 😊
Could you please tell me:
- Are you looking to *buy a property*?
- Or would you like to *book a site visit*?`,

    hindi: `मैं समझ नहीं पाया। 😊
क्या आप बता सकते हैं:
- क्या आप *प्रॉपर्टी खरीदना* चाहते हैं?
- या *साइट विज़िट बुक* करनी है?`,

    gujarati: `મને સમજાયું નહીં. 😊
શું આપ જણાવી શકો:
- શું આપ *property ખરીદવા* માંગો છો?
- કે *site visit book* કરવી છે?`,

    hinglish: `Mujhe samajh nahi aaya. 😊
Kya aap bata sakte hain:
- Kya aap *property kharidna* chahte hain?
- Ya *site visit book* karni hai?`
  }
};

// ============================================================
// FUNCTION: getLocalizedMessage
// ============================================================
// Gets the right message for the right language
// If language not found → falls back to English
//
// INPUT:  messageKey ("greeting"), language ("hindi")
// OUTPUT: the message string in that language
// ============================================================
const getLocalizedMessage = (messageKey, language = 'english') => {
  // Get the message category (e.g., all greeting messages)
  const messageCategory = messages[messageKey];

  // If category doesn't exist → return error message
  if (!messageCategory) {
    console.error(`❌ Message key "${messageKey}" not found!`);
    return 'Hello! How can I help you?';
  }

  // Return message in requested language, fallback to English
  return messageCategory[language] || messageCategory['english'];
};

// ── EXPORT ───────────────────────────────────────────────────
module.exports = { getLocalizedMessage, messages };