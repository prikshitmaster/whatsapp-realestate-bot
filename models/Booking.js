// ============================================================
// 📖 models/Booking.js
// ============================================================
// 🧒 WHAT IS A BOOKING?
// When user says "I want to visit this property"
// We create a Booking record with all details!
// Like an appointment in a doctor's diary 📅
// ============================================================

const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    // Which user booked?
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    // Quick access phone
    phone: {
      type: String,
      required: true
    },

    // Which property they want to visit
    propertyId: {
      type: String,
      default: null
    },

    propertyName: {
      type: String,
      default: null
    },

    // Visit date (what user typed — "25 April")
    visitDate: {
      type: String,
      required: true
    },

    // Visit time (what user typed — "10 AM")
    visitTime: {
      type: String,
      required: true
    },

    // Is the booking confirmed/cancelled?
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled'],
      default: 'pending'
    }
  },
  {
    timestamps: true
  }
);

const Booking = mongoose.model('Booking', bookingSchema);
module.exports = Booking;