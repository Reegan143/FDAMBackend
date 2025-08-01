const DisputesModel = require('../models/disputeModel');
const UserModel = require('../models/userModel');
const TransactionModel = require('../models/tranasactionModel');
const crypto = require('crypto');

class DisputesRepository {
    async createDispute(disputeData) {
        console.log('[DB QUERY] DisputesModel.create', disputeData);
        return await DisputesModel.create(disputeData);
    }

    async findDisputeByTransactionId(transactionId) {
        const query = DisputesModel.findOne({ transactionId });
        console.log('[DB QUERY] DisputesModel.findOne', query.getQuery());
        return await query;
    }

    async findTransactionById(transactionId) {
        const query = TransactionModel.findOne({ transactionId });
        console.log('[DB QUERY] TransactionModel.findOne', query.getQuery());
        return await query;
    }

    async findUserByDebitCard(debitCardNumber) {
        const query = UserModel.findOne({ debitCardNumber });
        console.log('[DB QUERY] UserModel.findOne', query.getQuery());
        return await query;
    }

    async findAdmin() {        
        const query = UserModel.findOne({ role: 'admin' });
        console.log('[DB QUERY] UserModel.findOne', query.getQuery());
        return await query;
      }

    async getAllDisputes() {
        const query = DisputesModel.find().sort({ createdAt: -1 });
        console.log('[DB QUERY] DisputesModel.find', query.getQuery(), 'sort: { createdAt: -1 }');
        return await query;
    }

    async getUserDisputes(email) {
        const query = DisputesModel.find({ email }).sort({ createdAt: -1 });
        console.log('[DB QUERY] DisputesModel.find', query.getQuery(), 'sort: { createdAt: -1 }');
        return await query;
    }

    async getDisputeById(id) {
        const query = DisputesModel.findById(id);
        console.log('[DB QUERY] DisputesModel.findById', id);
        return await query;
    }

    async getDisputeByVendorName(vendorName) {
        const query = DisputesModel.find({ vendorName });
        console.log('[DB QUERY] DisputesModel.find', query.getQuery());
        return await query;
    }

    async getDisputeByTicketNumber(ticketNumber) {
        const query = DisputesModel.findOne({ticketNumber });
        console.log('[DB QUERY] DisputesModel.findOne', query.getQuery());
        return await query;
    }
    async generateUniqueTicketNumber() {
        let ticketNumber;
        do {
            ticketNumber = crypto.randomInt(100000 , 900000);
            console.log('[DB QUERY] DisputesModel.exists', { ticketNumber });
        } while (await DisputesModel.exists({ ticketNumber }));
        return ticketNumber;
    }
    async updateById(disputeId, status, remarks, adminId){
        const updateData = { status, adminRemarks: remarks, resolvedBy: adminId, resolvedAt: new Date() };
        const query = DisputesModel.findByIdAndUpdate(
            disputeId,
            updateData,
            { new: true }
        );
        console.log('[DB QUERY] DisputesModel.findByIdAndUpdate', disputeId, updateData);
        return await query;
    }

    async saveDispute(disputes){
        console.log('[DB QUERY] disputes.save', disputes);
        return await disputes.save();
    }
}

module.exports = new DisputesRepository();
