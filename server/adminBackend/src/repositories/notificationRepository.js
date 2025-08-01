const NotificationModel = require('../models/noticationModel');

class NotificationRepository {
    async createNotification(notificationData) {
        console.log('[DB QUERY] NotificationModel.create', notificationData);
        return await NotificationModel.create(notificationData);
    }

    async getUserNotifications(email) {
        const query = NotificationModel.find({ email }).sort({ createdAt: -1 });
        console.log('[DB QUERY] NotificationModel.find', query.getQuery(), 'sort: { createdAt: -1 }');
        return await query;
    }

    async markNotificationAsRead(id) {
        const query = NotificationModel.findByIdAndUpdate(id, { isRead: true }, { new: true });
        console.log('[DB QUERY] NotificationModel.findByIdAndUpdate', id, { isRead: true });
        return await query;
    }

  
}

module.exports = new NotificationRepository();
