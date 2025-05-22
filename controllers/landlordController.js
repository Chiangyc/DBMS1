import {
  getPropertiesByLandlord,
  getPropertyById,
  addProperty,
  updateProperty,
  deleteProperty,
  getAvailableRooms
} from '../models/propertyModel.js';
import * as roomModel from '../models/roomModel.js';
//import * as Model from '../models/maintenanceModel.js';
import maintenanceModel from '../models/maintenanceModel.js';
import notificationModel from '../models/notificationModel.js';


const landlordController = {

  // 得到所有維修紀錄
  async getAllMaintenances(req, res) {
    try {
      const landlord_ID = req.session.user?.landlord_ID;
  
      if (!landlord_ID) {
        console.log("❌ 沒有登入的房東");
        return res.status(401).json({ message: 'Unauthorized: landlord not logged in' });
      }
  
      console.log("🔍 landlord_ID:", landlord_ID);
  
      const result = await maintenanceModel.getRequestsByLandlord(landlord_ID);
      console.log("✅ maintenance result:", result);
  
      res.json(result);
    } catch (err) {
      console.error("❌ Fetch maintenance failed:", err);
      res.status(500).json({ error: 'Fetch maintenance failed' });
    }
  },

  // 更新維修狀態
  async updateMaintenanceStatus(req, res) {
    try {
      const { id } = req.params;
      const { status, reply } = req.body;
  
      // 更新維修狀態與回覆
      const result = await maintenanceModel.updateStatusAndReply(id, status, reply);
  
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Maintenance request not found' });
      }
  
      // 查詢該筆維修資料的 tenant_ID 與 item
      const request = await maintenanceModel.getRequestById(id);
if (!request) {
  return res.status(404).json({ message: 'Maintenance request not found' });
}
const { tenant_ID, item } = request;

const title = `維修申請狀態更新：${item}`;
const message = `目前狀態已更新為「${status}」\n\n房東留言：${reply || '無'}`;
await notificationModel.create({ tenant_ID, title, message });

  
      res.json({ message: 'Status updated & notification sent' });
  
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Update failed' });
    }
  },
  
  // 拒絕維修申請
  async rejectMaintenanceRequest(req, res) {
    try {
      const maintenance_ID = req.params.id;
      const { reply } = req.body;

      const result = await maintenanceModel.rejectRequest(maintenance_ID, reply);

      if (result.affectedRows === 0) {
        return res.status(400).json({ message: 'Cannot reject: already processed or not found' });
      }

      res.json({ message: 'Request rejected' });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Reject failed' });
    }
  }
};

export default landlordController;
