const UserModel = require('../models/userModel');

class UserProfileRepository {
    async getUserByEmail(email) {
        const query = UserModel.findOne({ email }, { password: 0 });
        console.log('[DB QUERY] UserModel.findOne', query.getQuery(), '{ password: 0 }');
        return await query;
    }

    async updateUserProfile(email, updateData) {
        const query = UserModel.findOneAndUpdate({ email }, updateData, { new: true });
        console.log('[DB QUERY] UserModel.findOneAndUpdate', query.getQuery(), updateData);
        return await query;
    }

    async updateUserPassword(email, hashedPassword) {
        const query = UserModel.findOneAndUpdate({ email }, { password: hashedPassword }, { new: true });
        console.log('[DB QUERY] UserModel.findOneAndUpdate', query.getQuery(), { password: hashedPassword });
        return await query;
    }
}

module.exports = new UserProfileRepository();
