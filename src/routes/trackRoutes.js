const express = require('express');
const router = express.Router();
const trackController = require('../controllers/trackController');
const rateLimiter = require('../middlewares/rateLimiter');

router.get('/:id', rateLimiter, trackController.getTrack);
router.get('/:id/stream', rateLimiter, trackController.getTrackStream);

module.exports = router;