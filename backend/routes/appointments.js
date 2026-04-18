const express = require('express');
const Appointment = require('../models/Appointment');
const { authenticate, adminOnly, optionalAuth } = require('../middleware/auth');

const router = express.Router();

// POST /api/appointments — create new booking (guests allowed)
router.post('/', optionalAuth, async (req, res) => {
  try {
    const { name, email, phone, age, greyLevel, notes, date, time } = req.body;

    if (!name || !email || !phone || !date || !time) {
      return res.status(400).json({ message: 'Name, email, phone, date, and time are required' });
    }

    const appointment = await Appointment.create({
      name, email, phone, age, greyLevel, notes, date, time,
      userId: req.user?._id,
      status: 'pending',
    });

    res.status(201).json({ message: 'Appointment booked successfully', appointment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/appointments — admin: all | user: their own
router.get('/', authenticate, async (req, res) => {
  try {
    let query = {};
    if (req.user.role !== 'admin') query = { userId: req.user._id };

    const appointments = await Appointment.find(query)
      .sort({ createdAt: -1 })
      .lean();

    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PATCH /api/appointments/:id — update status (admin only)
router.patch('/:id', authenticate, adminOnly, async (req, res) => {
  try {
    const { status, doctorNotes, treatmentPlan } = req.body;
    const updates = {};
    if (status) updates.status = status;
    if (doctorNotes) updates.doctorNotes = doctorNotes;
    if (treatmentPlan) updates.treatmentPlan = treatmentPlan;

    const appt = await Appointment.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!appt) return res.status(404).json({ message: 'Appointment not found' });
    res.json(appt);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/appointments/:id (admin only)
router.delete('/:id', authenticate, adminOnly, async (req, res) => {
  try {
    await Appointment.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
