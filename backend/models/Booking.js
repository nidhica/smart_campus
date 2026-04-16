const { pool } = require('../config/database');

class Booking {
  static async create(bookingData) {
    const { resource_id, booked_by, start_time, end_time } = bookingData;
    const query = 'INSERT INTO bookings (resource_id, booked_by, start_time, end_time) VALUES (?, ?, ?, ?)';
    const values = [resource_id, booked_by, start_time, end_time];
    const [result] = await pool.execute(query, values);
    return { id: result.insertId, resource_id, booked_by, start_time, end_time };
  }

  static async findAll() {
    const query = 'SELECT * FROM bookings ORDER BY start_time DESC';
    const [rows] = await pool.execute(query);
    return rows;
  }

  static async findByUserId(userId) {
    const query = 'SELECT * FROM bookings WHERE booked_by = ? ORDER BY start_time DESC';
    const [rows] = await pool.execute(query, [userId]);
    return rows;
  }

  static async checkConflict(resource_id, start_time, end_time) {
    const query = 'SELECT * FROM bookings WHERE resource_id = ? AND ((start_time <= ? AND end_time > ?) OR (start_time < ? AND end_time >= ?) OR (start_time >= ? AND end_time <= ?))';
    const [rows] = await pool.execute(query, [resource_id, start_time, end_time, start_time, end_time, start_time, end_time]);
    return rows.length > 0;
  }
}

module.exports = Booking;