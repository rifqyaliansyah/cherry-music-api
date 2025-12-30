const express = require('express');
const router = express.Router();
const searchController = require('../controllers/searchController');
const rateLimiter = require('../middlewares/rateLimiter');

router.get('/', rateLimiter, searchController.search);

module.exports = router;