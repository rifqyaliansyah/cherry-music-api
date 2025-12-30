const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const adminAuth = require('../middlewares/adminAuth');

// Auth
router.post('/login', adminController.login);
router.post('/logout', adminAuth, adminController.logout);

// Lyrics management
router.get('/lyrics', adminAuth, adminController.getAllLyrics);
router.post('/lyrics', adminAuth, adminController.createLyrics);
router.get('/lyrics/:id', adminAuth, adminController.getLyricsById);
router.put('/lyrics/:id', adminAuth, adminController.updateLyricsMetadata);
router.delete('/lyrics/:id', adminAuth, adminController.deleteLyrics);

// Lines management
router.post('/lyrics/:lyricsId/lines', adminAuth, adminController.addLine);
router.post('/lyrics/:lyricsId/lines/bulk', adminAuth, adminController.bulkCreateLines);
router.put('/lyrics/lines/:lineId', adminAuth, adminController.updateLine);
router.delete('/lyrics/lines/:lineId', adminAuth, adminController.deleteLine);

// Publish/unpublish
router.post('/lyrics/:id/publish', adminAuth, adminController.publishLyrics);
router.post('/lyrics/:id/unpublish', adminAuth, adminController.unpublishLyrics);

module.exports = router;