const queueService = require('../services/queueService');
const { successResponse, errorResponse } = require('../utils/response');

exports.getQueue = async (req, res, next) => {
    try {
        const userId = req.user?.id || req.sessionId;
        const queue = await queueService.getUserQueue(userId);
        return successResponse(res, queue);
    } catch (error) {
        next(error);
    }
};

exports.addToQueue = async (req, res, next) => {
    try {
        const userId = req.user?.id || req.sessionId;
        const { trackId, trackData } = req.body;

        const queue = await queueService.getUserQueue(userId);
        const item = await queueService.addToQueue(queue.id, trackId, trackData);

        return successResponse(res, item, 'Track added to queue');
    } catch (error) {
        next(error);
    }
};

exports.removeFromQueue = async (req, res, next) => {
    try {
        const userId = req.user?.id || req.sessionId;
        const { itemId } = req.params;

        const queue = await queueService.getUserQueue(userId);
        const result = await queueService.removeFromQueue(queue.id, itemId);

        return successResponse(res, result, 'Track removed from queue');
    } catch (error) {
        next(error);
    }
};

exports.reorderQueue = async (req, res, next) => {
    try {
        const userId = req.user?.id || req.sessionId;
        const { itemIds } = req.body;

        const queue = await queueService.getUserQueue(userId);
        const result = await queueService.reorderQueue(queue.id, itemIds);

        return successResponse(res, result, 'Queue reordered');
    } catch (error) {
        next(error);
    }
};

exports.updateSettings = async (req, res, next) => {
    try {
        const userId = req.user?.id || req.sessionId;
        const { shuffle, repeat, currentIndex } = req.body;

        const queue = await queueService.getUserQueue(userId);
        const updated = await queueService.updateQueueSettings(queue.id, {
            shuffle,
            repeat,
            currentIndex
        });

        return successResponse(res, updated, 'Queue settings updated');
    } catch (error) {
        next(error);
    }
};

exports.shuffle = async (req, res, next) => {
    try {
        const userId = req.user?.id || req.sessionId;
        const queue = await queueService.getUserQueue(userId);
        const result = await queueService.shuffleQueue(queue.id);

        return successResponse(res, result, 'Queue shuffled');
    } catch (error) {
        next(error);
    }
};

exports.unshuffle = async (req, res, next) => {
    try {
        const userId = req.user?.id || req.sessionId;
        const queue = await queueService.getUserQueue(userId);
        const result = await queueService.unshuffleQueue(queue.id);

        return successResponse(res, result, 'Queue unshuffled');
    } catch (error) {
        next(error);
    }
};

exports.clearQueue = async (req, res, next) => {
    try {
        const userId = req.user?.id || req.sessionId;
        const queue = await queueService.getUserQueue(userId);
        const result = await queueService.clearQueue(queue.id);

        return successResponse(res, result, 'Queue cleared');
    } catch (error) {
        next(error);
    }
};