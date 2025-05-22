import maintenanceModel from '../models/maintenanceModel.js';
import notificationModel from '../models/notificationModel.js';

const statusMap = {
  'pending': 0,
  'received': 1,
  'completed': 2,
  'rejected': 3,
  'cancelled': 4
};

const tenantController = {
  // 租客提交維修申請
  async submitMaintenance(req, res) {
    try {
      const tenant_ID = req.session.user.tenant_ID;
      const { item, description, date, room_ID } = req.body;
  
      const status = statusMap['pending'];
  
      const result = await maintenanceModel.createRequest({
        item,
        description,
        date,
        room_ID,
        tenant_ID,
        status
      });
  
      res.status(201).json({ message: 'Request submitted', result });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Submission failed' });
    }
  },
  

  // 租客查詢自己的申請
  async getMyMaintenances(req, res) {
    try {
      const tenant_ID = req.session.user.tenant_ID; // 正確從登入 session 拿
      const result = await maintenanceModel.getRequestsByTenant(tenant_ID);
      res.json(result);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Fetch failed' });
    }
  },
  

  // 租客取消申請
  async cancelMaintenanceRequest(req, res) {
    try {
      const tenant_ID = req.session.user.tenant_ID;
      const maintenance_ID = req.params.id;
  
      const result = await maintenanceModel.cancelRequest(maintenance_ID, tenant_ID);
  
      if (result.affectedRows === 0) {
        return res.status(400).json({ message: 'Cannot cancel: not found or already processed' });
      }
  
      res.json({ message: 'Request cancelled' });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Cancel failed' });
    }
  },

  async getNotifications(req, res) {
    try {
      const tenant_ID = req.session.user?.tenant_ID;
  
      if (!tenant_ID) {
        console.log("tenant_ID not found in session:", req.session.user);
        return res.status(401).json({ message: "Unauthorized: no tenant_ID in session" });
      }
  
      console.log("👤 Current tenant_ID in session:", tenant_ID);
  
      const notis = await notificationModel.getAllByTenant(tenant_ID);
      res.json(notis);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Fetch notifications failed' });
    }
  },
  
  

  async markNotificationAsRead(req, res) {
    try {
      const { id } = req.params;
      await notificationModel.markAsRead(id);
      res.json({ message: 'Marked as read' });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Failed to update read status' });
    }
  }
  
};
 

export default tenantController;
