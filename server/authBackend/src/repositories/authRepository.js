const AuthModel = require('../models/authModel');

class AuthRepository {
    async createUser(userData) {
        // Mongoose does not expose a query object for create, so log the data
        console.log('[DB QUERY] AuthModel.create', userData);
        return await AuthModel.create(userData);
    }

    async findVendor(vendorName) {
        const query = AuthModel.findOne({ vendorName: vendorName });
        console.log('[DB QUERY] AuthModel.findOne', query.getQuery());
        return await query;
    }
    async findUserByEmail(email){
        const query = AuthModel.findOne({ email: email });
        console.log('[DB QUERY] AuthModel.findOne', query.getQuery());
        return await query;
    }

    
}

module.exports = new AuthRepository();
