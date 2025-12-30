const express = require('express');
const router = express.Router();
const lyricsController = require('../controllers/lyricsController');
const rateLimiter = require('../middlewares/rateLimiter');

router.get('/:trackId', rateLimiter, lyricsController.getLyrics);
router.get('/:trackId/active', rateLimiter, lyricsController.getActiveLyric);

module.exports = router;