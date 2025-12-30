const soundcloudService = require('../services/soundcloudService');
const { successResponse, errorResponse } = require('../utils/response');

exports.search = async (req, res, next) => {
    try {
        const { q, type = 'tracks', limit = 20, offset = 0 } = req.query;

        if (!q) {
            return errorResponse(res, 'Query parameter required', 400);
        }

        const results = await soundcloudService.search(q, type, limit, offset);
        return successResponse(res, results);
    } catch (error) {
        next(error);
    }
};