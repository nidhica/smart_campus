const express = require('express');
const Booking = require('../models/Booking');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Create booking
router.post('/', authenticateToken, async (req, res) => {
  const { resource_id, start_time, end_time } = req.body;
  try {
    const conflict = await Booking.checkConflict(resource_id, start_time, end_time);
    if (conflict) return res.status(409).json({ message: 'Booking conflict' });
    const booking = await Booking.create({ resource_id, booked_by: req.user.id, start_time, end_time });
    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get bookings for the user (or all for admin)
router.get('/', authenticateToken, async (req, res) => {
  try {
    const rows = req.user.role === 'admin'
      ? await Booking.findAll()
      : await Booking.findByUserId(req.user.id);
    res.json(rows);
  } catch (error) {
    console.error('Booking fetch error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;