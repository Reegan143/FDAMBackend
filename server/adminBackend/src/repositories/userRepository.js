const UserModel = require('../models/userModel');

class UserRepository {
    async createUser(userData) {
        console.log('[DB QUERY] UserModel.create', userData);
        return await UserModel.create(userData);
    }

    async findVendor(vendorName) {
        const query = UserModel.findOne({ vendorName: vendorName });
        console.log('[DB QUERY] UserModel.findOne', query.getQuery());
        return await query;
    }

    async findUserByEmail(email) {
        const query = UserModel.findOne({ email });
        console.log('[DB QUERY] UserModel.findOne', query.getQuery());
        return await query;
    }

    async findUserByAccNo(accNo) {
        const query = UserModel.findOne({ accNo });
        console.log('[DB QUERY] UserModel.findOne', query.getQuery());
        return await query;
    }

    async findUserByCuid(cuid) {
        const query = UserModel.findOne({ cuid });
        console.log('[DB QUERY] UserModel.findOne', query.getQuery());
        return await query;
    }

    async findUserById(userId) {
        const query = UserModel.findById(userId);
        console.log('[DB QUERY] UserModel.findById', userId);
        return await query;
    }

    async findUserByDebitCard(debitCardNumber) {
        const query = UserModel.findOne({ debitCardNumber });
        console.log('[DB QUERY] UserModel.findOne', query.getQuery());
        return await query;
    }

    async updateUserById(userId, updateData) {
        const query = UserModel.findByIdAndUpdate(userId, updateData, { new: true });
        console.log('[DB QUERY] UserModel.findByIdAndUpdate', userId, updateData);
        return await query;
    }

    async deleteUserById(userId) {
        const query = UserModel.findByIdAndDelete(userId);
        console.log('[DB QUERY] UserModel.findByIdAndDelete', userId);
        return await query;
    }

    async getAllUsers() {
        const query = UserModel.find();
        console.log('[DB QUERY] UserModel.find', query.getQuery());
        return await query;
    }

    async storeOTP(email, otp) {
        const query = UserModel.findOneAndUpdate({ email }, { otp }, { new: true });
        console.log('[DB QUERY] UserModel.findOneAndUpdate', query.getQuery(), { otp });
        return await query;
    }

    async verifyOTP(email, otp) {
        const query = UserModel.findOne({ email, otp });
        console.log('[DB QUERY] UserModel.findOne', query.getQuery());
        const user = await query;
        return user ? true : false;
    }

    async findOneAndUpdate(email,apiKey){
        const query = UserModel.findOneAndUpdate({ email }, { apiKey }, { new: true });
        console.log('[DB QUERY] UserModel.findOneAndUpdate', query.getQuery(), { apiKey });
        return await query;
    }
}

module.exports = new UserRepository();
