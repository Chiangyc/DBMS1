import mysqlConnectionPool from '../lib/mysql.js';

// 獲取物業下的所有房間
async function getRoomsByProperty(propertyId, landlordId) {
  try {
    const [rows] = await mysqlConnectionPool.query(
      `SELECT r.* FROM Room r
       JOIN Property p ON r.property_ID = p.property_ID
       WHERE r.property_ID = ? AND p.landlord_ID = ?`,
      [propertyId, landlordId]
    );
    return rows;
  } catch (error) {
    throw new Error(`Error fetching rooms: ${error.message}`);
  }
}

// 獲取單個房間
async function getRoomById(roomId, landlordId) {
  try {
    const [rows] = await mysqlConnectionPool.query(
      `SELECT r.* FROM Room r
       JOIN Property p ON r.property_ID = p.property_ID
       WHERE r.room_ID = ? AND p.landlord_ID = ?`,
      [roomId, landlordId]
    );
    return rows[0];
  } catch (error) {
    throw new Error(`Error fetching room: ${error.message}`);
  }
}

// 新增房間
async function addRoom(roomData, propertyId, landlordId) {
  try {
    const {
      size,
      type,
      status,
      rent_date,
      rent_price,
      individual_Wifi,
      individual_laundry,
      individual_fridge,
      individual_TV,
      tenant_ID
    } = roomData;
    // 驗證物業是否存在且屬於房東
    const [property] = await mysqlConnectionPool.query(
      'SELECT * FROM Property WHERE property_ID = ? AND landlord_ID = ?',
      [propertyId, landlordId]
    );
    if (!property[0]) {
      throw new Error('Property not found or not owned by landlord');
    }
    const [result] = await mysqlConnectionPool.query(
      `INSERT INTO Room (
        size, type, status, rent_date, rent_price, individual_Wifi, individual_laundry, 
        individual_fridge, individual_TV, tenant_ID, property_ID
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        size,
        type,
        status,
        rent_date,
        rent_price,
        individual_Wifi,
        individual_laundry,
        individual_fridge,
        individual_TV,
        tenant_ID,
        propertyId
      ]
    );
    return { room_ID: result.insertId, ...roomData, property_ID: propertyId };
  } catch (error) {
    throw new Error(`Error adding room: ${error.message}`);
  }
}

// 更新房間
async function updateRoom(roomId, roomData, landlordId) {
  try {
    const {
      size,
      type,
      status,
      rent_date,
      rent_price,
      individual_Wifi,
      individual_laundry,
      individual_fridge,
      individual_TV,
      tenant_ID
    } = roomData;
    const [result] = await mysqlConnectionPool.query(
      `UPDATE Room r
       JOIN Property p ON r.property_ID = p.property_ID
       SET r.size = ?, r.type = ?, r.status = ?, r.rent_date = ?, r.rent_price = ?, 
           r.individual_Wifi = ?, r.individual_laundry = ?, 
           r.individual_fridge = ?, r.individual_TV = ?, r.tenant_ID = ?
       WHERE r.room_ID = ? AND p.landlord_ID = ?`,
      [
        size,
        type,
        status,
        rent_date,
        rent_price,
        individual_Wifi,
        individual_laundry,
        individual_fridge,
        individual_TV,
        tenant_ID,
        roomId,
        landlordId
      ]
    );
    if (result.affectedRows === 0) {
      throw new Error('Room not found or not owned by landlord');
    }
    return { room_ID: roomId, ...roomData };
  } catch (error) {
    throw new Error(`Error updating room: ${error.message}`);
  }
}

// 刪除房間
async function deleteRoom(roomId, landlordId) {
  try {
    const [result] = await mysqlConnectionPool.query(
      `DELETE r FROM Room r
       JOIN Property p ON r.property_ID = p.property_ID
       WHERE r.room_ID = ? AND p.landlord_ID = ?`,
      [roomId, landlordId]
    );
    if (result.affectedRows === 0) {
      throw new Error('Room not found or not owned by landlord');
    }
    return { message: 'Room deleted successfully' };
  } catch (error) {
    throw new Error(`Error deleting room: ${error.message}`);
  }
}

// 根據 room_ID 找到對應的 property 資訊（房東視角）
async function getPropertyByRoomId(roomId, landlordId) {
  try {
    const [rows] = await mysqlConnectionPool.query(
      `SELECT Property.*
       FROM Room
       JOIN Property ON Room.property_ID = Property.property_ID
       WHERE Room.room_ID = ? AND Property.landlord_ID = ?`,
      [roomId, landlordId]
    );
    return rows[0];
  } catch (error) {
    throw new Error(`Error fetching property: ${error.message}`);
  }
}

// 獲取房客租用的所有房間
async function getRoomsByTenant(tenantId) {
  try {
    const [rows] = await mysqlConnectionPool.query(
<<<<<<< HEAD
      `SELECT *
       FROM Room
       WHERE tenant_ID = ?`,
=======
      `SELECT 
       r.*, 
       p.address AS property_address,
       p.landlord_id AS landlord_id
       FROM room r
       JOIN property p ON r.property_id = p.property_id
       WHERE r.tenant_id = ?`,
>>>>>>> 6c44116 (SmartRent project)
      [tenantId]
    );
    return rows;
  } catch (error) {
    throw new Error(`Error fetching tenant's rooms: ${error.message}`);
  }
}

// 根據房間 ID 取得房客資訊
async function getTenantInfoByRoom(roomId) {
  try {
    const [rows] = await mysqlConnectionPool.query(
      `SELECT t.tenant_ID, t.tenant_name, t.tenant_email, t.tenant_telephone
       FROM Room r
       JOIN Tenant t ON r.tenant_ID = t.tenant_ID
       WHERE r.room_ID = ? AND r.tenant_ID IS NOT NULL`,
      [roomId]
    );    
    return rows[0]; // 若沒有房客則為 undefined
  } catch (error) {
    throw new Error(`Error fetching tenant info: ${error.message}`);
  }
}


// 獲取房客指定房間的物業資訊
async function getPropertyByRoomIdForTenant(roomId, tenantId) {
  try {
    const [rows] = await mysqlConnectionPool.query(
      `SELECT p.*
       FROM Property p
       JOIN Room r ON p.property_ID = r.property_ID
       WHERE r.room_ID = ? AND r.tenant_ID = ? AND r.status = 1`,
      [roomId, tenantId]
    );
    return rows[0];
  } catch (error) {
    throw new Error(`Error fetching property for tenant's room: ${error.message}`);
  }
}
//獲取全部房間
async function getRoomsByLandlord(landlordId) {
  const sql = `
    SELECT r.*, p.address
    FROM Room r
    JOIN Property p ON r.property_ID = p.property_ID
    WHERE p.landlord_ID = ?
  `;
  const [rows] = await mysqlConnectionPool.query(sql, [landlordId]);
  return rows;
}

export {
  addRoom,
  deleteRoom,
  getPropertyByRoomId,
  getPropertyByRoomIdForTenant,
  getRoomById,
  getRoomsByProperty,
  getRoomsByTenant,
  updateRoom,
  getRoomsByLandlord,
  getTenantInfoByRoom
};