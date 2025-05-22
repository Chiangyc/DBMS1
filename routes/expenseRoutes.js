import express from 'express';
import {
  createExpense,
  getRoomExpenses,
  updateRoomExpense,
  deleteRoomExpense
} from '../controllers/expenseController.js';

const router = express.Router();

// 新增費用（房東）
router.post('/property/:propertyId/room/:roomId', createExpense);

// 查詢房間費用（房東或房客）
router.get('/property/:propertyId/room/:roomId', getRoomExpenses);

// 編輯費用（房東）
router.put('/room/:roomId/date/:date', updateRoomExpense);

// 刪除費用（房東）
router.delete('/room/:roomId/date/:date', deleteRoomExpense);

export default router;