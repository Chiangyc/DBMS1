import db from '../lib/mysql.js';

// 狀態對應數值
const statusMap = {
  'pending': 0,
  'received': 1,
  'completed': 2,
  'rejected': 3,
  'cancelled': 4
};

const maintenanceModel = {
  async createRequest({ item, description, date, room_ID, tenant_ID, status }) {
    const sql = `
      INSERT INTO Maintenance (item, description, date, status, room_ID, tenant_ID)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    const [result] = await db.query(sql, [item, description, date, status, room_ID, tenant_ID]);
    return result;
  },

  async getRequestsByTenant(tenant_ID) {
    const sql = `
      SELECT 
        maintenance_ID,
        item,
        description,
        DATE_FORMAT(date, '%Y-%m-%d') AS date,
        status,
        reply,
        room_ID,
        tenant_ID
      FROM Maintenance
      WHERE tenant_ID = ?
      ORDER BY maintenance_ID DESC
    `;
    const [rows] = await db.query(sql, [tenant_ID]);
    return rows;
  },
  
  async getRequestsByLandlord(landlord_ID) {
    const sql = `
      SELECT 
        m.maintenance_ID,
        m.item,
        m.description,
        DATE_FORMAT(m.date, '%Y-%m-%d') AS date,
        m.status,
        m.reply,
        m.room_ID,
        t.tenant_name,
        r.type AS room_type,
        p.Address AS property_address
      FROM Maintenance m
      JOIN Room r ON m.room_ID = r.room_ID
      JOIN Property p ON r.property_ID = p.Property_ID
      JOIN Tenant t ON m.tenant_ID = t.tenant_ID
      WHERE p.Landlord_ID = ?
      ORDER BY m.maintenance_ID DESC
    `;
    const [rows] = await db.query(sql, [landlord_ID]);
    return rows;
  },

  async updateStatusAndReply(maintenance_ID, status, reply) {
    const sqlUpdate = `
      UPDATE Maintenance
      SET status = ?, reply = ?
      WHERE maintenance_ID = ?
    `;
    const [result] = await db.query(sqlUpdate, [status, reply, maintenance_ID]);
  
    return result;
  },
  async getRequestById(maintenance_ID) {
    const sql = `
      SELECT maintenance_ID, item, tenant_ID
      FROM Maintenance
      WHERE maintenance_ID = ?
    `;
    const [rows] = await db.query(sql, [maintenance_ID]);
    return rows[0]; // 回傳單筆物件
  },

  async cancelRequest(maintenance_ID, tenant_ID) {
    const sql = `
      UPDATE Maintenance
      SET status = ?
      WHERE maintenance_ID = ? AND tenant_ID = ? AND status = ?
    `;
    const [result] = await db.query(sql, [
      statusMap['cancelled'],
      maintenance_ID,
      tenant_ID,
      statusMap['pending']
    ]);
    return result;
  },

  async rejectRequest(maintenance_ID, reply) {
    const sql = `
      UPDATE Maintenance
      SET status = ?, reply = ?
      WHERE maintenance_ID = ? AND status = ?
    `;
    const [result] = await db.query(sql, [
      statusMap['rejected'],
      reply,
      maintenance_ID,
      statusMap['pending']
    ]);
    return result;
  }
};

export default maintenanceModel;
