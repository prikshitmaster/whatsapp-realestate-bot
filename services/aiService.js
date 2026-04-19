// ============================================================
// 📖 services/aiService.js — GROQ VERSION
// ============================================================
// 🧒 WHAT IS GROQ?
// Groq is a super FAST and FREE AI service!
// Website: https://console.groq.com
// It uses Llama AI model (made by Meta/Facebook)
// Key starts with: gsk_
//
// 🧒 DON'T CONFUSE:
// Groq (groq.com) = what we use ✅
// Grok (x.ai)    = Elon Musk's AI ❌ (different!)
// ============================================================

const axios = require('axios');

// 🧒 Groq's home address and our secret key
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

// 🧒 Free model on Groq — very fast!
const GROQ_MODEL = 'llama-3.1-8b-instant';

// ============================================================
// 🔵 FUNCTION: detectLanguageAndIntent
// ============================================================
// Sends user message to Groq AI
// Gets back: language + intent + extracted info
// ============================================================
const detectLanguageAndIntent = async (userMessage) => {
  try {
    // 🧒 Safety check — make sure message exists
    if (!userMessage) {
      console.log('⚠️ No message provided!');
      return getDefaultResponse();
    }

    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🤖 Sending to Groq AI...');
    console.log('📝 Message:', userMessage);
    console.log('🔑 Key loaded?', GROQ_API_KEY ? '✅ YES' : '❌ NO!');

    const response = await axios({
      method: 'POST',
      url: GROQ_API_URL,
      headers: {
        // 🧒 Our password to use Groq
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      },
      data: {
        // 🧒 Which AI model to use (free!)
        model: GROQ_MODEL,

        // 🧒 Max length of reply
        max_tokens: 300,

        // 🧒 Tell AI to ONLY reply in JSON format
        response_format: { type: 'json_object' },

        messages: [
          {
            role: 'system',
            // 🧒 Job description for the AI
            content: `You are a language and intent detector for a real estate WhatsApp chatbot in India.

ALWAYS return a valid JSON object with this EXACT structure:
{
  "language": "english",
  "intent": "greeting",
  "confidence": "high",
  "extractedInfo": {
    "budget": null,
    "propertyType": null,
    "location": null
  }
}

language must be ONE of: english, hindi, gujarati, hinglish
intent must be ONE of: greeting, property_search, budget_response, type_response, booking_request, confirmation, rejection, help, unknown

Examples:
- "Hello" → intent: greeting, language: english
- "Namaste mujhe ghar chahiye" → intent: greeting, language: hindi  
- "mane 2BHK joie che" → intent: property_search, language: gujarati
- "my budget is 50 lakh" → intent: budget_response, language: english`
          },
          {
            role: 'user',
            content: `Analyze this WhatsApp message and return JSON only: "${userMessage}"`
          }
        ]
      }
    });

    // 🧒 Pull out AI's reply
    const rawReply = response.data.choices[0].message.content;
    console.log('🤖 Groq raw reply:', rawReply);

    // 🧒 Convert text reply to JavaScript object
    const parsed = JSON.parse(rawReply);
    console.log('✅ Parsed result:', parsed);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

    return parsed;

  } catch (error) {
    // 🧒 Print full error details
    console.error('━━━━━━ GROQ ERROR ━━━━━━');
    console.error('❌ Message:', error.message);
    console.error('❌ Status:', error.response?.status);
    console.error('❌ Details:', JSON.stringify(error.response?.data, null, 2));
    console.error('━━━━━━━━━━━━━━━━━━━━━━━━');

    return getDefaultResponse();
  }
};

// ============================================================
// 🟢 FUNCTION: generateAIReply
// ============================================================
// Asks Groq to write a friendly reply in correct language
// ============================================================
const generateAIReply = async (context, language = 'english') => {
  try {
    const response = await axios({
      method: 'POST',
      url: GROQ_API_URL,
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      },
      data: {
        model: GROQ_MODEL,
        max_tokens: 200,
        messages: [
          {
            role: 'system',
            content: `You are a friendly real estate assistant in India for WhatsApp.
Reply ONLY in ${language} language.
Keep replies short — maximum 3 sentences.
Be warm and helpful, never robotic.`
          },
          {
            role: 'user',
            content: context
          }
        ]
      }
    });

    return response.data.choices[0].message.content;

  } catch (error) {
    console.error('❌ Reply error:', error.message);
    return 'Hello! How can I help you find your dream home? 🏠';
  }
};

// ============================================================
// 🔧 HELPER: getDefaultResponse
// ============================================================
// 🧒 Safe backup if AI fails
// Like: if electricity goes out → use a candle!
// ============================================================
const getDefaultResponse = () => ({
  language: 'english',
  intent: 'unknown',
  confidence: 'low',
  extractedInfo: {
    budget: null,
    propertyType: null,
    location: null
  }
});

module.exports = { detectLanguageAndIntent, generateAIReply };