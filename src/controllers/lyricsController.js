const lyricsService = require('../services/lyricsService');
const { successResponse, errorResponse } = require('../utils/response');

exports.getLyrics = async (req, res, next) => {
    try {
        const { trackId } = req.params;
        const lyrics = await lyricsService.getLyricsByTrackId(trackId);

        if (!lyrics) {
            return errorResponse(res, 'Lyrics not found', 404);
        }

        return successResponse(res, lyrics);
    } catch (error) {
        next(error);
    }
};

exports.getActiveLyric = async (req, res, next) => {
    try {
        const { trackId } = req.params;
        const { time } = req.query;

        const activeLine = await lyricsService.getActiveLyricAtTime(trackId, parseFloat(time));

        return successResponse(res, activeLine);
    } catch (error) {
        next(error);
    }
};