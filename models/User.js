// ============================================================
// 📖 models/User.js
// ============================================================
// 🧒 WHAT IS A MODEL?
// A model = a TEMPLATE for how data looks in database
//
// Like: a FORM at a doctor's office
// Every patient fills the SAME form
// Name: ___  Age: ___  Phone: ___
//
// Our User "form" has:
// phone, language, name, createdAt
//
// 🧒 WHAT IS A SCHEMA?
// Schema = the form design (which fields exist)
// Model = the form itself (used to create/read data)
// ============================================================

const mongoose = require('mongoose');

// 🧒 Design the "form" for a User
const userSchema = new mongoose.Schema(
  {
    // Phone number — unique per user (like a student ID)
    phone: {
      type: String,
      required: true,  // MUST have a phone number
      unique: true     // No two users can have same number
    },

    // Which language they prefer
    language: {
      type: String,
      enum: ['english', 'hindi', 'gujarati', 'hinglish'],
      default: 'english'
    },

    // Their name (if we ever ask for it)
    name: {
      type: String,
      default: null
    },

    // What step they are on in our conversation
    currentStep: {
      type: String,
      default: 'NEW'
    },

    // Their budget preference
    budget: {
      type: Object,
      default: null
    },

    // Their property type preference
    propertyType: {
      type: String,
      default: null
    }
  },
  {
    // 🧒 timestamps: true → MongoDB auto-adds:
    // createdAt (when user first messaged)
    // updatedAt (when we last updated their data)
    timestamps: true
  }
);

// 🧒 Create the model from the schema
// Like: printing the form so we can use it!
// "User" = name of the collection in MongoDB
const User = mongoose.model('User', userSchema);

module.exports = User;