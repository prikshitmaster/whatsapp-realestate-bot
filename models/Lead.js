// ============================================================
// 📖 models/Lead.js
// ============================================================
// 🧒 WHAT IS A LEAD?
// In sales, a "lead" = a potential customer
// We store what they want so our sales team can follow up!
// ============================================================

const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema(
  {
    // 🧒 Which user is this lead for?
    // Like: "This inquiry belongs to phone +91987..."
    userId: {
      type: mongoose.Schema.Types.ObjectId, // MongoDB's unique ID format
      ref: 'User', // Points to the User collection
      required: true
    },

    // Their phone (for quick access)
    phone: {
      type: String,
      required: true
    },

    // Budget they selected
    budget: {
      type: String,
      default: null
    },

    // Property type they want
    propertyType: {
      type: String,
      enum: ['2BHK', '3BHK', 'Villa', null],
      default: null
    },

    // Where is this lead in our sales process?
    // 🧒 Like: which stage of the game are they on?
    status: {
      type: String,
      enum: [
        'new',          // Just started
        'qualified',    // Gave budget + type
        'interested',   // Saw properties
        'booked',       // Booked a visit
        'converted',    // Actually bought!
        'lost'          // Not interested anymore
      ],
      default: 'new'
    },

    // Which language they speak
    language: {
      type: String,
      default: 'english'
    }
  },
  {
    timestamps: true
  }
);

const Lead = mongoose.model('Lead', leadSchema);
module.exports = Lead;