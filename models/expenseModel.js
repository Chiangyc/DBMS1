import mysqlConnectionPool from '../lib/mysql.js';
import { getRoomById } from './roomModel.js';

// 新增費用
async function addExpense(expenseData, propertyId, roomId, landlordId) {
  try {
    const { electricity_fees, water_fees, rental_expense, date } = expenseData;
    // 驗證房間是否存在且屬於指定物業和房東
    const room = await getRoomById(roomId, landlordId);
    if (!room || room.property_ID !== parseInt(propertyId)) {
      throw new Error('Room not found or not in specified property');
    }
    const total_expense = electricity_fees + water_fees + rental_expense;
    const [result] = await mysqlConnectionPool.query(
      `INSERT INTO Expense (room_ID, date, electricity_fees, water_fees, rental_expense)
       VALUES (?, ?, ?, ?, ?)`,
      [roomId, date, electricity_fees, water_fees, rental_expense]
    );
    return {
      room_ID: roomId,
      date,
      electricity_fees,
      water_fees,
      rental_expense,
      total_expense
    };
  } catch (error) {
    throw new Error(`Error adding expense: ${error.message}`);
  }
}

// 查詢房間費用（房東或房客）
async function getExpensesByRoom(propertyId, roomId, userId, userType) {
  try {
    let query;
    const params = [roomId];
    if (userType === 'landlord') {
      query = `
        SELECT e.*, (e.electricity_fees + e.water_fees + e.rental_expense) AS total_expense
        FROM Expense e
        JOIN Room r ON e.room_ID = r.room_ID
        JOIN Property p ON r.property_ID = p.property_ID
        WHERE e.room_ID = ? AND p.property_ID = ? AND p.landlord_ID = ?
      `;
      params.push(propertyId, userId);
    } else if (userType === 'tenant') {
      query = `
        SELECT e.*, (e.electricity_fees + e.water_fees + e.rental_expense) AS total_expense
        FROM Expense e
        JOIN Room r ON e.room_ID = r.room_ID
        WHERE e.room_ID = ? AND r.tenant_ID = ?
      `;
      params.push(userId);
    } else {
      throw new Error('Invalid user type');
    }
    const [rows] = await mysqlConnectionPool.query(query, params);
    return rows;
  } catch (error) {
    throw new Error(`Error fetching expenses: ${error.message}`);
  }
}

// 編輯費用（房東）
async function updateExpense(roomId, date, expenseData, landlordId) {
    try {
      const { electricity_fees, water_fees, rental_expense } = expenseData;
  
      const room = await getRoomById(roomId, landlordId);
      if (!room) throw new Error('Room not found or not owned by landlord');
  
      const total_expense = electricity_fees + water_fees + rental_expense;
  
      const [result] = await mysqlConnectionPool.query(
        `UPDATE Expense
         SET electricity_fees = ?, water_fees = ?, rental_expense = ?
         WHERE room_ID = ? AND date = ?`,
        [electricity_fees, water_fees, rental_expense, roomId, date]
      );
  
      if (result.affectedRows === 0) throw new Error('Expense not found');
  
      return {
        room_ID: roomId,
        date,
        electricity_fees,
        water_fees,
        rental_expense,
        total_expense
      };
    } catch (error) {
      throw new Error(`Error updating expense: ${error.message}`);
    }
  }
  

// 刪除費用（房東）
async function deleteExpense(roomId, date, landlordId) {
  try {
    // 驗證房間是否存在且屬於房東
    const room = await getRoomById(roomId, landlordId);
    if (!room) {
      throw new Error('Room not found or not owned by landlord');
    }
    const [result] = await mysqlConnectionPool.query(
      `DELETE FROM Expense
       WHERE room_ID = ? AND date = ?`,
      [roomId, date]
    );
    if (result.affectedRows === 0) {
      throw new Error('Expense not found');
    }
    return { message: 'Expense deleted successfully' };
  } catch (error) {
    throw new Error(`Error deleting expense: ${error.message}`);
  }
}

export {
  addExpense,
  getExpensesByRoom,
  updateExpense,
  deleteExpense
};