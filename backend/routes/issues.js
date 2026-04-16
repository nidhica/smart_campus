const express = require('express');
const Issue = require('../models/Issue');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Report issue (students)
router.post('/', authenticateToken, async (req, res) => {
  if (req.user.role !== 'student') return res.status(403).json({ message: 'Only students can report issues' });

  const { title, description, category, location } = req.body;
  try {
    const issue = await Issue.create({ title, description, category, location, reported_by: req.user.id });
    res.status(201).json(issue);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all issues (admins)
router.get('/', authenticateToken, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Only admins can view all issues' });

  try {
    const issues = await Issue.findAll();
    res.json(issues);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update issue status (admins)
router.put('/:id', authenticateToken, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Only admins can update issues' });

  const { status, assigned_to } = req.body;
  try {
    const issue = await Issue.updateStatus(req.params.id, status, assigned_to);
    res.json(issue);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;