const { pool } = require('../config/database');

class Resource {
  static async getAll() {
    const query = 'SELECT * FROM resources ORDER BY name';
    const [rows] = await pool.execute(query);
    return rows;
  }
}

module.exports = Resource;