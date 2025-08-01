const DisputesModel = require('../models/disputeModel');
const UserModel = require('../models/userModel');
const DisputesRepository = require('../repositories//disputesRepository')
const ApiModel = require('../models/apiModel');

class AdminRepository {
    async createAdmin(adminData) {
        console.log('[DB QUERY] UserModel.create', adminData);
        return await UserModel.create(adminData);
    }

    async getAllDisputes(){
        // Logging is handled in DisputesRepository
        return await DisputesRepository.getAllDisputes()
    }


    async findAdminByEmail(email) {
        const query = UserModel.findOne({ email });
        console.log('[DB QUERY] UserModel.findOne', query.getQuery());
        return await query;
    }

    
    async findAndDeleteApiKeyRequest(id){
        const query = ApiModel.findByIdAndDelete(id);
        console.log('[DB QUERY] ApiModel.findByIdAndDelete', id);
        return await query;
    }
    
    async findApiKeyRequest(id) {
        const query = ApiModel.findOne({ _id : id });
        console.log('[DB QUERY] ApiModel.findOne', query.getQuery());
        return await query;
    }
    async updateApiKeyRequest(id, status) {
        const query = ApiModel.findOneAndUpdate({_id : id} , {status : status});
        console.log('[DB QUERY] ApiModel.findOneAndUpdate', query.getQuery(), { status });
        return await query;
    }


    async getAllApiKeyRequests(){
        const query = ApiModel.find();
        console.log('[DB QUERY] ApiModel.find', query.getQuery());
        return await query;
    }

    async updateDisputeStatus(disputeId, status, remarks, adminId) {
        // Logging is handled in DisputesRepository
        const disputes = await DisputesRepository.getDisputeById(disputeId)
        if (!disputes) throw new Error('Dispute not found');
        if (disputes.status === 'Resolved' || disputes.status === "closed") throw new Error('Dispute already resolved');
        return await DisputesRepository.updateById(disputeId, status, remarks, adminId)
    }

    async generateFraudReport(startDate, endDate) {
        const pipeline = [
            {
                $match: {
                    createdAt: { $gte: new Date(startDate), $lte: new Date(endDate) }
                }
            },
            {
                $group: {
                    _id: "$complaintType",
                    count: { $sum: 1 },
                    totalAmount: { $sum: "$disputedAmount" }
                }
            }
        ];
        console.log('[DB QUERY] DisputesModel.aggregate', JSON.stringify(pipeline));
        return await DisputesModel.aggregate(pipeline);
    }
}

module.exports = new AdminRepository();
