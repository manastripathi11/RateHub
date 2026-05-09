const express = require('express');
const { getAllUsers, getDashboardStats, createUser } = require('../controllers/userController');
const authMiddleware = require('../middleware/auth');
const roleMiddleware = require('../middleware/role');

const router = express.Router();

router.get('/', authMiddleware, roleMiddleware(['admin']), getAllUsers);
router.get('/stats', authMiddleware, roleMiddleware(['admin']), getDashboardStats);
router.post('/', authMiddleware, roleMiddleware(['admin']), createUser);

module.exports = router;
