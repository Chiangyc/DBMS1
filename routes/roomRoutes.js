import express from 'express';
import {
  createRoom,
  deleteRoomData,
  getPropertyByRoom,
  getRoom,
  getRooms,
  getTenantRoomProperty,
  getTenantRooms,
  updateRoomData,
  getTenantByRoom,
  getAllRoomsByLandlord
} from '../controllers/roomController.js';

const router = express.Router();

// ✅ 放前面：取得房東所有房間，否則會被 /:roomId 攔截
router.get('/my', getAllRoomsByLandlord);

// 獲取房客租用的所有房間
router.get('/tenant/rooms', getTenantRooms);

// 獲取房客指定房間的物業資訊
router.get('/tenant/:roomId/property', getTenantRoomProperty);

// 獲取某物業的所有房間
router.get('/property/:propertyId', getRooms);

// 新增房間
router.post('/property/:propertyId', createRoom);

// 更新房間
router.put('/:roomId', updateRoomData);

// 刪除房間
router.delete('/:roomId', deleteRoomData);

// 房間對應物業資訊（房東視角）
router.get('/:roomId/property', getPropertyByRoom);

router.get('/:roomId/tenant', getTenantByRoom); // GET /room/:roomId/tenant

// 獲取單個房間
router.get('/:roomId', getRoom);  // ❗這要放最後

export default router;
