const DisputesModel = require('../models/disputeModel');


class DisputesRepository {

    async getAllDisputes() {
        const query = DisputesModel.find().sort({ createdAt: -1 });
        console.log('[DB QUERY] DisputesModel.find', query.getQuery(), 'sort: { createdAt: -1 }');
        return await query;
    }

    async getDisputeById(id) {
        const query = DisputesModel.findById(id);
        console.log('[DB QUERY] DisputesModel.findById', id);
        return await query;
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

}

module.exports = new DisputesRepository();
