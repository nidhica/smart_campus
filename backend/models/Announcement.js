const { pool } = require('../config/database');

class Announcement {
  static async create(announcementData) {
    const { title, content, created_by } = announcementData;
    const query = 'INSERT INTO announcements (title, content, created_by) VALUES (?, ?, ?)';
    const values = [title, content, created_by];
    const [result] = await pool.execute(query, values);
    return { id: result.insertId, title, content, created_by };
  }

  static async findAll() {
    const query = 'SELECT * FROM announcements ORDER BY created_at DESC';
    const [rows] = await pool.execute(query);
    return rows;
  }
}

module.exports = Announcement;