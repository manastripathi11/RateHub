const express = require('express');
const { submitRating, getUserRatings } = require('../controllers/ratingController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, submitRating);
router.get('/me', authMiddleware, getUserRatings);

module.exports = router;
