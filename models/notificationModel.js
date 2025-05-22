import db from '../lib/mysql.js';

const notificationModel = {
  async create({ tenant_ID, title, message }) {
    const sql = `
      INSERT INTO Notification (tenant_ID, title, message)
      VALUES (?, ?, ?)
    `;
    const [result] = await db.query(sql, [tenant_ID, title, message]);
    return result;
  },

  async getAllByTenant(tenant_ID) {
    const sql = `
      SELECT * FROM Notification
      WHERE tenant_ID = ?
      ORDER BY created_at DESC
    `;
    const [rows] = await db.query(sql, [tenant_ID]);
    return rows;
  },
  
  async markAsRead(notification_ID) {
    const sql = `
      UPDATE Notification
      SET is_read = 1
      WHERE notification_ID = ?
    `;
    const [result] = await db.query(sql, [notification_ID]);
    return result;
  }
  
};

export default notificationModel;