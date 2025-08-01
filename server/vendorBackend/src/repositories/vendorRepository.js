const VendorModel = require('../models/vendorModel');
const DisputesModel = require('../models/disputeModel');
const NotificationModel = require('../models/noticationModel');
const UserModel = require('../models/userModel');
const ApiModel = require('../models/apiModel');

class VendorRepository {

    async createApiKeyRequest(apiData) {
        console.log('[DB QUERY] ApiModel.create', apiData);
        return await ApiModel.create(apiData);
    }

    
    async findApiKeyRequestByTransactionId(transactionId) {
        const query = ApiModel.find({ transactionId : transactionId });
        console.log('[DB QUERY] ApiModel.find', query.getQuery());
        return await query;
    }

    async findAllVendors() {
        const query = UserModel.find({role : "vendor"});
        console.log('[DB QUERY] UserModel.find', query.getQuery());
        return await query;
    }
    async findVendorByEmail(email) {
        const query = UserModel.findOne({ email });
        console.log('[DB QUERY] UserModel.findOne', query.getQuery());
        return await query;
    }

    async findVendorByName(vendorName) {
        const query = UserModel.findOne({ vendorName });
        console.log('[DB QUERY] UserModel.findOne', query.getQuery());
        return await query;
    }

    async updateVendorApiKey(vendorName, apiKey) {
        const query = VendorModel.findOneAndUpdate({ vendorName }, { apiKey }, { new: true });
        console.log('[DB QUERY] VendorModel.findOneAndUpdate', query.getQuery(), { apiKey });
        return await query;
    }

    async findDisputeById(disputeId) {
        const query = DisputesModel.findById(disputeId);
        console.log('[DB QUERY] DisputesModel.findById', disputeId);
        return await query;
    }

    async saveDispute(dispute) {
        console.log('[DB QUERY] dispute.save', dispute);
        return await dispute.save();
    }

    async createNotification(notificationData) {
        console.log('[DB QUERY] NotificationModel.create', notificationData);
        return await NotificationModel.create(notificationData);
    }
}

module.exports = new VendorRepository();
