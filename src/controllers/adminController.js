const lyricsService = require('../services/lyricsService');
const { successResponse, errorResponse } = require('../utils/response');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const authConfig = require('../config/auth');

exports.login = async (req, res, next) => {
    try {
        const { username, password } = req.body;

        if (username !== authConfig.adminUsername) {
            return errorResponse(res, 'Invalid credentials', 401);
        }

        const isValid = await bcrypt.compare(password, await bcrypt.hash(authConfig.adminPassword, 10));

        if (!isValid) {
            return errorResponse(res, 'Invalid credentials', 401);
        }

        const token = jwt.sign(
            { username, role: 'admin' },
            authConfig.jwtSecret,
            { expiresIn: authConfig.jwtExpiresIn }
        );

        res.cookie('admin_token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return successResponse(res, { token }, 'Login successful');
    } catch (error) {
        next(error);
    }
};

exports.logout = async (req, res, next) => {
    try {
        res.clearCookie('admin_token');
        return successResponse(res, null, 'Logout successful');
    } catch (error) {
        next(error);
    }
};

exports.createLyrics = async (req, res, next) => {
    try {
        const { trackId, trackTitle, trackArtist } = req.body;
        const lyrics = await lyricsService.createLyrics(trackId, trackTitle, trackArtist);

        return successResponse(res, lyrics, 'Lyrics created', 201);
    } catch (error) {
        next(error);
    }
};

exports.getAllLyrics = async (req, res, next) => {
    try {
        const { page = 1, limit = 20, status } = req.query;
        const result = await lyricsService.getAllLyrics(parseInt(page), parseInt(limit), status);

        return successResponse(res, result);
    } catch (error) {
        next(error);
    }
};

exports.getLyricsById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const lyrics = await lyricsService.getLyricsById(id);

        if (!lyrics) {
            return errorResponse(res, 'Lyrics not found', 404);
        }

        return successResponse(res, lyrics);
    } catch (error) {
        next(error);
    }
};

exports.addLine = async (req, res, next) => {
    try {
        const { lyricsId } = req.params;
        const { lineNumber, startTime, endTime, text } = req.body;

        const line = await lyricsService.addLyricLine(lyricsId, lineNumber, startTime, endTime, text);

        return successResponse(res, line, 'Line added', 201);
    } catch (error) {
        next(error);
    }
};

exports.updateLine = async (req, res, next) => {
    try {
        const { lineId } = req.params;
        const updates = req.body;

        const line = await lyricsService.updateLyricLine(lineId, updates);

        return successResponse(res, line, 'Line updated');
    } catch (error) {
        next(error);
    }
};

exports.deleteLine = async (req, res, next) => {
    try {
        const { lineId } = req.params;
        const result = await lyricsService.deleteLyricLine(lineId);

        return successResponse(res, result, 'Line deleted');
    } catch (error) {
        next(error);
    }
};

exports.bulkCreateLines = async (req, res, next) => {
    try {
        const { lyricsId } = req.params;
        const { lines } = req.body;

        const created = await lyricsService.bulkCreateLines(lyricsId, lines);

        return successResponse(res, created, 'Lines created', 201);
    } catch (error) {
        next(error);
    }
};

exports.publishLyrics = async (req, res, next) => {
    try {
        const { id } = req.params;
        const lyrics = await lyricsService.publishLyrics(id);

        return successResponse(res, lyrics, 'Lyrics published');
    } catch (error) {
        next(error);
    }
};

exports.unpublishLyrics = async (req, res, next) => {
    try {
        const { id } = req.params;
        const lyrics = await lyricsService.unpublishLyrics(id);

        return successResponse(res, lyrics, 'Lyrics unpublished');
    } catch (error) {
        next(error);
    }
};

exports.updateLyricsMetadata = async (req, res, next) => {
    try {
        const { id } = req.params;
        const metadata = req.body;

        const lyrics = await lyricsService.updateLyricsMetadata(id, metadata);

        return successResponse(res, lyrics, 'Lyrics metadata updated');
    } catch (error) {
        next(error);
    }
};

exports.deleteLyrics = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await lyricsService.deleteLyrics(id);

        return successResponse(res, result, 'Lyrics deleted');
    } catch (error) {
        next(error);
    }
};