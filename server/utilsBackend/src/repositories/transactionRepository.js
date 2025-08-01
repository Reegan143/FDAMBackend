const TransactionModel = require('../models/tranasactionModel');
const UserModel = require('../models/userModel');

class TransactionRepository {
    async createTransaction(transactionData) {
        console.log('[DB QUERY] TransactionModel.create', transactionData);
        return await TransactionModel.create(transactionData);
    }

    async findUserByAccNo(accNo) {
        const query = UserModel.findOne({ accNo: accNo });
        console.log('[DB QUERY] UserModel.findOne', query.getQuery());
        return await query;
    }

    async findTransactionById(transactionId) {
        const query = TransactionModel.findOne({ transactionId });
        console.log('[DB QUERY] TransactionModel.findOne', query.getQuery());
        return await query;
    }

    async findFailedTransactionById(transactionId) {
        const query = TransactionModel.findOne({ transactionId, status: 'failed' });
        console.log('[DB QUERY] TransactionModel.findOne', query.getQuery());
        return await query;
    }

    async updateTransactionStatus(transactionId, status) {
        const query = TransactionModel.findOneAndUpdate({ transactionId }, { status }, { new: true });
        console.log('[DB QUERY] TransactionModel.findOneAndUpdate', query.getQuery(), { status });
        return await query;
    }

    async getUserByEmail(email) {
        const query = UserModel.findOne({ email });
        console.log('[DB QUERY] UserModel.findOne', query.getQuery());
        return await query;
    }

    async updateUserTransactions(email, transactions) {
        const query = UserModel.findOneAndUpdate({ email }, { transactions }, { new: true });
        console.log('[DB QUERY] UserModel.findOneAndUpdate', query.getQuery(), { transactions });
        return await query;
    }

    async deleteUserTransactions(email) {
        const query = UserModel.findOneAndUpdate({ email }, { transactions: [] }, { new: true });
        console.log('[DB QUERY] UserModel.findOneAndUpdate', query.getQuery(), { transactions: [] });
        return await query;
    }
}

module.exports = new TransactionRepository();
