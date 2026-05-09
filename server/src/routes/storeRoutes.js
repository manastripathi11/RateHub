const express = require('express');
const { createStore, getAllStores, getStoreOwnerDashboard } = require('../controllers/storeController');
const authMiddleware = require('../middleware/auth');
const roleMiddleware = require('../middleware/role');

const router = express.Router();

router.get('/', authMiddleware, getAllStores);
router.post('/', authMiddleware, roleMiddleware(['admin']), createStore);
router.get('/owner-dashboard', authMiddleware, roleMiddleware(['store_owner']), getStoreOwnerDashboard);

module.exports = router;
