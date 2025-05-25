import {
  addRoom,
  deleteRoom,
  getPropertyByRoomId,
  getPropertyByRoomIdForTenant,
  getRoomById,
  getRoomsByProperty,
  getRoomsByTenant,
  updateRoom,
  getTenantInfoByRoom,
  getRoomsByLandlord
} from '../models/roomModel.js';

<<<<<<< HEAD
=======
export const sql = `
  SELECT 
    r.*, 
    p.address AS property_address
  FROM rooms r
  JOIN properties p ON r.property_id = p.id
`;

>>>>>>> 6c44116 (SmartRent project)
// 獲取物業下的所有房間（房東視角）
export const getRooms = async (req, res) => {
  console.log("🎯 session in getRooms:", req.session);

  const { propertyId } = req.params;
  const landlordId = req.session?.user?.landlord_ID;
  console.log("🧠 landlordId:", landlordId);

  if (!landlordId) {
    return res.status(401).json({ error: "請先登入" });
  }

  const rooms = await getRoomsByProperty(propertyId, landlordId);
  console.log("🏠 rooms result:", rooms);

  res.status(200).json(rooms);
};





// 獲取單個房間（房東視角）
export const getRoom = async (req, res) => {
  try {
    const { roomId } = req.params;
    const landlordId = req.session?.user?.landlord_ID;

    if (!landlordId) {
      return res.status(401).json({ error: '請先登入' });
    }

    const room = await getRoomById(roomId, landlordId);

    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    res.status(200).json(room);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// 新增房間（房東視角）
export const createRoom = async (req, res) => {
  try {
    const { propertyId } = req.params;
    const landlordId = req.session?.user?.landlord_ID;
    if (!landlordId) {
      return res.status(401).json({ message: "請先登入" });
    }

    const roomData = req.body;
    const newRoom = await addRoom(roomData, propertyId, landlordId);
    res.status(201).json(newRoom);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 更新房間（房東視角）
export const updateRoomData = async (req, res) => {
  try {
    const { roomId } = req.params;
    const landlordId = req.session?.user?.landlord_ID;

    console.log("🧩 roomId:", roomId);
    console.log("🧩 landlordId:", landlordId);
    console.log("🧩 req.body:", req.body);

    if (!landlordId) {
      return res.status(401).json({ error: "請先登入" });
    }

    const roomData = req.body;
    const updatedRoom = await updateRoom(roomId, roomData, landlordId);
    res.status(200).json(updatedRoom);
  } catch (error) {
    console.error("❌ 更新房間錯誤：", error);
    res.status(500).json({ error: error.message });
  }
};



// 刪除房間（房東視角）
export const deleteRoomData = async (req, res) => {
  try {
    const { roomId } = req.params;
    const landlordId = req.body.landlord_ID;
    const room = await getRoomById(roomId, landlordId);
    if (!room) {
      return res.status(404).json({ error: 'Room not found or not owned by landlord' });
    }
    const result = await deleteRoom(roomId, landlordId);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 根據房間取得所屬房產資訊（房東視角）
export const getPropertyByRoom = async (req, res) => {
  try {
    const { roomId } = req.params;
    const landlordId = req.session.user.landlord_ID;

    console.log("🔍 房東 ID：", landlordId);
    console.log("🔍 查詢 Room ID：", roomId);

    const property = await getPropertyByRoomId(roomId, landlordId);

    if (!property) {
      console.log("❌ 沒找到物業或不屬於房東");
      return res.status(404).json({ error: 'Property not found for this room or not owned by landlord' });
    }

    res.status(200).json(property);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getTenantRooms = async (req, res) => {
  try {
    console.log("Session user:", req.session.user);
    const tenantId = req.session.user.tenant_ID;
    const rooms = await getRoomsByTenant(tenantId);
<<<<<<< HEAD
=======
    
>>>>>>> 6c44116 (SmartRent project)

    if (rooms.length === 0) {
      return res.status(404).json({ error: 'No active rooms found for this tenant' });
    }

    res.status(200).json(rooms.length === 1 ? rooms[0] : rooms); // 如果只有一筆回傳物件，否則回傳陣列
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 獲取房客指定房間的物業資訊（房客視角）
export const getTenantRoomProperty = async (req, res) => {
  try {
    const { roomId } = req.params;
    const tenantId = req.body.tenant_ID;
    const property = await getPropertyByRoomIdForTenant(roomId, tenantId);
    if (!property) {
      return res.status(404).json({ error: 'Property not found for this room or not rented by tenant' });
    }
    res.status(200).json(property);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 根據房間取得房客資訊（房東視角）
export const getTenantByRoom = async (req, res) => {
  try {
    const { roomId } = req.params;
    const tenant = await getTenantInfoByRoom(roomId);

    if (!tenant) {
      return res.status(200).json({ message: "目前無房客" });
    }

    res.status(200).json(tenant);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 獲取房東的所有房間
export async function getAllRoomsByLandlord(req, res) {
  try {
    if (!req.session.user || req.session.user.identity !== 'landlord') {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const landlordId = req.session.user.landlord_ID;
    const rooms = await getRoomsByLandlord(landlordId);
    res.status(200).json(rooms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
