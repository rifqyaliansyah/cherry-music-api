const soundcloudService = require('../services/soundcloudService');
const { successResponse } = require('../utils/response');

exports.getTrack = async (req, res, next) => {
    try {
        const { id } = req.params;
        const track = await soundcloudService.getTrack(id);
        return successResponse(res, track);
    } catch (error) {
        next(error);
    }
};

exports.getTrackStream = async (req, res, next) => {
    try {
        const { id } = req.params;
        const stream = await soundcloudService.getTrackStream(id);
        return successResponse(res, stream);
    } catch (error) {
        next(error);
    }
};