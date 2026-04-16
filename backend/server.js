require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { pool } = require('./config/database');
const authRoutes = require('./routes/auth');
const issueRoutes = require('./routes/issues');
const announcementRoutes = require('./routes/announcements');
const bookingRoutes = require('./routes/bookings');
const resourceRoutes = require('./routes/resources');

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/issues', issueRoutes);
app.use('/api/announcements', announcementRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/resources', resourceRoutes);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});