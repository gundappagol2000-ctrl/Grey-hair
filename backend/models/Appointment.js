const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  // Patient details
  name: { type: String, required: [true, 'Name is required'], trim: true },
  email: { type: String, required: [true, 'Email is required'], lowercase: true, trim: true },
  phone: { type: String, required: [true, 'Phone is required'], trim: true },
  age: { type: Number },
  greyLevel: { type: String, enum: ['Just started (a few strands)', 'Moderate (10–30%)', 'Significant (30–60%)', 'Extensive (60%+)', ''] },
  notes: { type: String, trim: true },

  // Scheduling
  date: { type: String, required: [true, 'Date is required'] },
  time: { type: String, required: [true, 'Time is required'] },

  // Status management
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'completed', 'cancelled', 'no-show'],
    default: 'pending',
  },

  // Link to user account (optional — guest bookings allowed)
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },

  // Doctor notes
  doctorNotes: { type: String },
  treatmentPlan: { type: String },
}, {
  timestamps: true,
});

// Index for quick lookups
appointmentSchema.index({ email: 1 });
appointmentSchema.index({ phone: 1 });
appointmentSchema.index({ date: 1, status: 1 });

module.exports = mongoose.model('Appointment', appointmentSchema);
