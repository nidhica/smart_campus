const express = require('express');
const Announcement = require('../models/Announcement');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Create announcement (admins)
router.post('/', authenticateToken, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Only admins can create announcements' });

  const { title, content } = req.body;
  try {
    const announcement = await Announcement.create({ title, content, created_by: req.user.id });
    res.status(201).json(announcement);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all announcements (all users)
router.get('/', async (req, res) => {
  try {
    const announcements = await Announcement.findAll();
    res.json(announcements);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;