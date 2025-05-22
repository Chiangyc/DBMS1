import mysqlConnectionPool from '../lib/mysql.js';
import {
  getPropertiesByLandlord,
  getPropertyById,
  addProperty,
  updateProperty,
  deleteProperty,
  getAvailableRooms,
  getRoomsByPropertyId
} from '../models/propertyModel.js';

//  獲取房東的所有物業
export const getProperties = async (req, res) => {
  try {
    const landlordId = req.session?.user?.landlord_ID;
    if (!landlordId) {
      return res.status(401).json({ message: "Unauthorized. Please log in." });
    }

    const properties = await getPropertiesByLandlord(landlordId);
    res.status(200).json(properties);
  } catch (error) {
    console.error("❌ Error getting properties:", error);
    res.status(500).json({ message: error.message });
  }
};

// 獲取單個物業
export const getProperty = async (req, res) => {
  try {
    const { propertyId } = req.params;
    const landlordId = req.session?.user?.landlord_ID;
    if (!landlordId) {
      return res.status(401).json({ message: "Unauthorized. Please log in." });
    }

    const property = await getPropertyById(propertyId, landlordId);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    res.status(200).json(property);
  } catch (error) {
    console.error("❌ Error getting property:", error);
    res.status(500).json({ message: error.message });
  }
};

// 新增物業
export const createProperty = async (req, res) => {
  try {
    console.log("📦 Session:", req.session);
    console.log("📦 Body:", req.body);

    const landlordId = req.session?.user?.landlord_ID;
    if (!landlordId) {
      return res.status(401).json({ message: "請先登入" });
    }

    const propertyData = req.body;
    const newProperty = await addProperty(propertyData, landlordId);
    res.status(201).json(newProperty);
  } catch (error) {
    console.error("❌ 新增物業錯誤：", error);
    res.status(500).json({ message: error.message || 'Server error' });
  }
};

// 更新物業
export const updatePropertyData = async (req, res) => {
  try {
    const { propertyId } = req.params;
    const landlordId = req.session?.user?.landlord_ID;
    if (!landlordId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const propertyData = req.body;
    const updatedProperty = await updateProperty(propertyId, propertyData, landlordId);
    res.status(200).json(updatedProperty);
  } catch (error) {
    console.error("❌ Error updating property:", error);
    res.status(500).json({ message: error.message });
  }
};

// 刪除物業
export const deletePropertyData = async (req, res) => {
  try {
    const { propertyId } = req.params;
    const landlordId = req.session?.user?.landlord_ID;
    if (!landlordId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const result = await deleteProperty(propertyId, landlordId);
    res.status(200).json(result);
  } catch (error) {
    console.error("❌ Error deleting property:", error);
    res.status(500).json({ message: error.message });
  }
};

// 取得某個物業下的可用房間
export const getAvailableRoomsData = async (req, res) => {
  try {
    const { propertyId } = req.params;
    const landlordId = req.session?.user?.landlord_ID;
    if (!landlordId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const rooms = await getAvailableRooms(propertyId, landlordId);
    res.status(200).json(rooms);
  } catch (error) {
    console.error("❌ Error fetching available rooms:", error);
    res.status(500).json({ message: error.message });
  }
};
export const getAllRoomsByProperty = async (req, res) => {
  try {
    const { propertyId } = req.params;
    const [rows] = await mysqlConnectionPool.query(
      `SELECT * FROM Room WHERE property_ID = ?`,
      [propertyId]
    );
    res.status(200).json(rows);
  } catch (err) {
    console.error("❌ getAllRoomsByProperty 錯誤：", err);
    res.status(500).json({ error: err.message });
  }
};


