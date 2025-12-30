const express = require('express');
const router = express.Router();

const searchRoutes = require('./searchRoutes');
const trackRoutes = require('./trackRoutes');
const queueRoutes = require('./queueRoutes');
const lyricsRoutes = require('./lyricsRoutes');
const adminRoutes = require('./adminRoutes');

router.use('/search', searchRoutes);
router.use('/tracks', trackRoutes);
router.use('/queue', queueRoutes);
router.use('/lyrics', lyricsRoutes);
router.use('/admin', adminRoutes);

module.exports = router;