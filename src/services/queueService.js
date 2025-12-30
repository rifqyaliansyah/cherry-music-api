const { Queue, QueueItem } = require('../models');

class QueueService {
    async createQueue(userId, name = 'My Queue') {
        return await Queue.create({ userId, name });
    }

    async getQueue(queueId) {
        return await Queue.findByPk(queueId, {
            include: [{
                model: QueueItem,
                as: 'QueueItems',
                order: [['position', 'ASC']]
            }]
        });
    }

    async getUserQueue(userId) {
        let queue = await Queue.findOne({
            where: { userId },
            include: [{
                model: QueueItem,
                as: 'QueueItems',
                order: [['position', 'ASC']]
            }]
        });

        if (!queue) {
            queue = await this.createQueue(userId);
        }

        return queue;
    }

    async addToQueue(queueId, trackId, trackData) {
        const queue = await this.getQueue(queueId);
        const maxPosition = await QueueItem.max('position', { where: { queueId } }) || 0;

        const item = await QueueItem.create({
            queueId,
            trackId,
            trackData,
            position: maxPosition + 1
        });

        return item;
    }

    async removeFromQueue(queueId, itemId) {
        const item = await QueueItem.findOne({ where: { id: itemId, queueId } });
        if (!item) throw new Error('Item not found');

        await item.destroy();

        // Reorder remaining items
        const items = await QueueItem.findAll({
            where: { queueId },
            order: [['position', 'ASC']]
        });

        for (let i = 0; i < items.length; i++) {
            await items[i].update({ position: i + 1 });
        }

        return { success: true };
    }

    async reorderQueue(queueId, itemIds) {
        for (let i = 0; i < itemIds.length; i++) {
            await QueueItem.update(
                { position: i + 1 },
                { where: { id: itemIds[i], queueId } }
            );
        }
        return { success: true };
    }

    async updateQueueSettings(queueId, settings) {
        const queue = await Queue.findByPk(queueId);
        if (!queue) throw new Error('Queue not found');

        const { shuffle, repeat, currentIndex } = settings;

        const updateData = {};
        if (shuffle !== undefined) updateData.shuffle = shuffle;
        if (repeat !== undefined) updateData.repeat = repeat;
        if (currentIndex !== undefined) updateData.currentIndex = currentIndex;

        await queue.update(updateData);
        return queue;
    }

    async shuffleQueue(queueId) {
        const queue = await this.getQueue(queueId);
        const items = await QueueItem.findAll({
            where: { queueId },
            order: [['position', 'ASC']]
        });

        // Save original order
        const originalOrder = items.map(item => item.id);
        await queue.update({ originalOrder, shuffle: true });

        // Shuffle items
        const shuffled = [...items].sort(() => Math.random() - 0.5);

        for (let i = 0; i < shuffled.length; i++) {
            await shuffled[i].update({ position: i + 1 });
        }

        return { success: true };
    }

    async unshuffleQueue(queueId) {
        const queue = await this.getQueue(queueId);
        const { originalOrder } = queue;

        if (!originalOrder || originalOrder.length === 0) {
            return { success: true };
        }

        for (let i = 0; i < originalOrder.length; i++) {
            await QueueItem.update(
                { position: i + 1 },
                { where: { id: originalOrder[i], queueId } }
            );
        }

        await queue.update({ shuffle: false, originalOrder: [] });
        return { success: true };
    }

    async clearQueue(queueId) {
        await QueueItem.destroy({ where: { queueId } });
        await Queue.update(
            { currentIndex: 0, originalOrder: [] },
            { where: { id: queueId } }
        );
        return { success: true };
    }
}

module.exports = new QueueService();