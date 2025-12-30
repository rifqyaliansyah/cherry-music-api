const jwt = require('jsonwebtoken');
const authConfig = require('../config/auth');
const { errorResponse } = require('../utils/response');

const adminAuth = (req, res, next) => {
    try {
        const token = req.cookies.admin_token || req.headers.authorization?.split(' ')[1];

        if (!token) {
            return errorResponse(res, 'Authentication required', 401);
        }

        const decoded = jwt.verify(token, authConfig.jwtSecret);

        if (decoded.role !== 'admin') {
            return errorResponse(res, 'Admin access required', 403);
        }

        req.admin = decoded;
        next();
    } catch (error) {
        return errorResponse(res, 'Invalid token', 401);
    }
};

module.exports = adminAuth;