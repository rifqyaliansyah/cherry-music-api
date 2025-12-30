const { Lyrics, LyricLine } = require('../models');
const { Op } = require('sequelize');

class LyricsService {
    async createLyrics(trackId, trackTitle, trackArtist) {
        return await Lyrics.create({
            trackId,
            trackTitle,
            trackArtist,
            status: 'draft'
        });
    }

    async getLyricsByTrackId(trackId) {
        return await Lyrics.findOne({
            where: { trackId, status: 'published' },
            include: [{
                model: LyricLine,
                as: 'lines',
                order: [['lineNumber', 'ASC']]
            }]
        });
    }

    async getLyricsById(lyricsId) {
        return await Lyrics.findByPk(lyricsId, {
            include: [{
                model: LyricLine,
                as: 'lines',
                order: [['lineNumber', 'ASC']]
            }]
        });
    }

    async addLyricLine(lyricsId, lineNumber, startTime, endTime, text) {
        return await LyricLine.create({
            lyricsId,
            lineNumber,
            startTime,
            endTime,
            text
        });
    }

    async updateLyricLine(lineId, updates) {
        const line = await LyricLine.findByPk(lineId);
        if (!line) throw new Error('Lyric line not found');

        return await line.update(updates);
    }

    async deleteLyricLine(lineId) {
        const line = await LyricLine.findByPk(lineId);
        if (!line) throw new Error('Lyric line not found');

        const lyricsId = line.lyricsId;
        const lineNumber = line.lineNumber;

        await line.destroy();

        // Reorder remaining lines
        await LyricLine.update(
            { lineNumber: sequelize.literal('line_number - 1') },
            { where: { lyricsId, lineNumber: { [Op.gt]: lineNumber } } }
        );

        return { success: true };
    }

    async publishLyrics(lyricsId) {
        const lyrics = await Lyrics.findByPk(lyricsId);
        if (!lyrics) throw new Error('Lyrics not found');

        return await lyrics.update({ status: 'published' });
    }

    async unpublishLyrics(lyricsId) {
        const lyrics = await Lyrics.findByPk(lyricsId);
        if (!lyrics) throw new Error('Lyrics not found');

        return await lyrics.update({ status: 'draft' });
    }

    async getActiveLyricAtTime(trackId, currentTime) {
        const lyrics = await this.getLyricsByTrackId(trackId);
        if (!lyrics) return null;

        const activeLine = await LyricLine.findOne({
            where: {
                lyricsId: lyrics.id,
                startTime: { [Op.lte]: currentTime },
                [Op.or]: [
                    { endTime: { [Op.gte]: currentTime } },
                    { endTime: null }
                ]
            },
            order: [['startTime', 'DESC']]
        });

        return activeLine;
    }

    async bulkCreateLines(lyricsId, lines) {
        const lyricsLines = lines.map((line, index) => ({
            lyricsId,
            lineNumber: index + 1,
            startTime: line.startTime,
            endTime: line.endTime,
            text: line.text
        }));

        return await LyricLine.bulkCreate(lyricsLines);
    }

    async updateLyricsMetadata(lyricsId, metadata) {
        const lyrics = await Lyrics.findByPk(lyricsId);
        if (!lyrics) throw new Error('Lyrics not found');

        return await lyrics.update(metadata);
    }

    async deleteLyrics(lyricsId) {
        const lyrics = await Lyrics.findByPk(lyricsId);
        if (!lyrics) throw new Error('Lyrics not found');

        await LyricLine.destroy({ where: { lyricsId } });
        await lyrics.destroy();

        return { success: true };
    }

    async getAllLyrics(page = 1, limit = 20, status = null) {
        const offset = (page - 1) * limit;
        const where = status ? { status } : {};

        const { count, rows } = await Lyrics.findAndCountAll({
            where,
            limit,
            offset,
            order: [['createdAt', 'DESC']],
            include: [{
                model: LyricLine,
                as: 'lines',
                attributes: ['id'],
                required: false
            }]
        });

        return {
            total: count,
            page,
            totalPages: Math.ceil(count / limit),
            lyrics: rows
        };
    }
}

module.exports = new LyricsService();