const express = require('express');
const router = express.Router();
const queueController = require('../controllers/queueController');
const rateLimiter = require('../middlewares/rateLimiter');

router.get('/', rateLimiter, queueController.getQueue);
router.post('/add', rateLimiter, queueController.addToQueue);
router.delete('/:itemId', rateLimiter, queueController.removeFromQueue);
router.put('/reorder', rateLimiter, queueController.reorderQueue);
router.put('/settings', rateLimiter, queueController.updateSettings);
router.post('/shuffle', rateLimiter, queueController.shuffle);
router.post('/unshuffle', rateLimiter, queueController.unshuffle);
router.delete('/clear', rateLimiter, queueController.clearQueue);

module.exports = router;