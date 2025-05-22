import mysqlConnectionPool from '../lib/mysql.js';
import {
    addExpense,
    getExpensesByRoom,
    updateExpense,
    deleteExpense
  } from '../models/expenseModel.js';
  
  // 新增費用（房東）
  export const createExpense = async (req, res) => {
    try {
      const { propertyId, roomId } = req.params;
      const landlordId = req.session?.user?.landlord_ID;
  
      if (!landlordId) {
        return res.status(401).json({ error: '請先登入房東帳號' });
      }
  
      const expenseData = req.body;
  
      // ✅ 先檢查是否已存在該筆費用（房間＋日期）
      const [rows] = await mysqlConnectionPool.query(
        `SELECT * FROM Expense WHERE room_ID = ? AND date = ?`,
        [roomId, expenseData.date]
      );
      if (rows.length > 0) {
        return res.status(409).json({ error: "該房間此日期的費用已存在" });
      }
  
      // ✅ 若沒重複 → 寫入資料
      const newExpense = await addExpense(expenseData, propertyId, roomId, landlordId);
      res.status(201).json(newExpense);
  
    } catch (error) {
      console.error("❌ createExpense 發生錯誤：", error);
      res.status(500).json({ error: error.message });
    }
  };
  
  
  // 查詢房間費用（房東或房客）
  export const getRoomExpenses = async (req, res) => {
    try {
      const { propertyId, roomId } = req.params;
      const sessionUser = req.session?.user;
  
      if (!sessionUser) {
        return res.status(401).json({ error: '尚未登入，請重新登入' });
      }
  
      let expenses;
  
      if (sessionUser.identity === 'landlord') {
        expenses = await getExpensesByRoom(propertyId, roomId, sessionUser.landlord_ID, 'landlord');
      } else if (sessionUser.identity === 'tenant') {
        expenses = await getExpensesByRoom(propertyId, roomId, sessionUser.tenant_ID, 'tenant');
      } else {
        return res.status(403).json({ error: '未授權的身份' });
      }
  
      if (!expenses || expenses.length === 0) {
        return res.status(404).json({ error: 'No expenses found for this room' });
      }
  
      // 印出原始資料（含時區資訊）
      console.log("📦 原始資料 expenses：", expenses);
  
      // 格式化日期成 YYYY-MM-DD，避免前端自動轉時區
      const formattedExpenses = expenses.map(e => ({
        ...e,
        date: new Date(e.date.getTime() + 8 * 60 * 60 * 1000).toISOString().split('T')[0]
      }));
      
  
      res.status(200).json(formattedExpenses);
    } catch (error) {
      console.error('❌ getRoomExpenses 錯誤:', error);
      res.status(500).json({ error: error.message });
    }
  };
  
  
  
  
  // 編輯費用（房東）
  export const updateRoomExpense = async (req, res) => {
    try {
      const { roomId, date } = req.params;
      const sessionUser = req.session?.user;
  
      if (!sessionUser || sessionUser.identity !== 'landlord') {
        return res.status(401).json({ error: '請先登入房東帳號' });
      }
  
      const landlordId = sessionUser.landlord_ID;
      const expenseData = req.body;
  
      const updatedExpense = await updateExpense(roomId, date, expenseData, landlordId);
      res.status(200).json(updatedExpense);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
  
  
  // 刪除費用（房東）
  export const deleteRoomExpense = async (req, res) => {
    try {
      const { roomId, date } = req.params;
      const sessionUser = req.session?.user;
  
      if (!sessionUser || sessionUser.identity !== 'landlord') {
        return res.status(401).json({ error: '請先登入房東帳號' });
      }
  
      const landlordId = sessionUser.landlord_ID;
  
      const result = await deleteExpense(roomId, date, landlordId); // 這裡會 throw error
      res.status(200).json(result);
  
    } catch (error) {
      console.error("❌ deleteRoomExpense 錯誤：", error);
      res.status(500).json({ error: error.message });
    }
  };
  
  