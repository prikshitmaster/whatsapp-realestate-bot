// 🧒 Test file for Groq AI
require('dotenv').config();

console.log('━━━━━━ ENV CHECK ━━━━━━');
console.log('GROQ_API_KEY:', process.env.GROQ_API_KEY ? '✅ Loaded!' : '❌ MISSING!');
console.log('━━━━━━━━━━━━━━━━━━━━━━━\n');

const { detectLanguageAndIntent } = require('./services/aiService');

const runTest = async () => {
  console.log('TEST 1: English');
  const r1 = await detectLanguageAndIntent('Hello I want a 2BHK flat');
  console.log('Result:', r1);

  console.log('\nTEST 2: Hindi');
  const r2 = await detectLanguageAndIntent('Namaste mujhe ghar chahiye');
  console.log('Result:', r2);

  console.log('\nTEST 3: Gujarati');
  const r3 = await detectLanguageAndIntent('Kem cho mane flat joie che');
  console.log('Result:', r3);

  console.log('\n🎉 All tests done!');
};

runTest();