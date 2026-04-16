const { pool } = require('../config/database');

class Issue {
  static async create(issueData) {
    const { title, description, category, location, reported_by } = issueData;
    const query = 'INSERT INTO issues (title, description, category, location, status, reported_by) VALUES (?, ?, ?, ?, ?, ?)';
    const values = [title, description, category, location, 'OPEN', reported_by];
    const [result] = await pool.execute(query, values);
    return { id: result.insertId, title, description, category, location, status: 'OPEN', reported_by };
  }

  static async findAll() {
    const query = 'SELECT * FROM issues ORDER BY created_at DESC';
    const [rows] = await pool.execute(query);
    return rows;
  }

  static async updateStatus(id, status, assigned_to = null) {
    const query = 'UPDATE issues SET status = ?, assigned_to = ?, updated_at = NOW() WHERE id = ?';
    const values = [status, assigned_to, id];
    await pool.execute(query, values);
    const [rows] = await pool.execute('SELECT * FROM issues WHERE id = ?', [id]);
    return rows[0];
  }
}

module.exports = Issue;