const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/authMiddleware');
const { allowRoles } = require('../middleware/roleMiddleware');
const { addStore, getAllStores } = require('../controllers/storeController');

router.post(
  '/',
  verifyToken,
  allowRoles('ADMIN', 'STORE_OWNER'),
  addStore
);

router.get(
  '/',
  verifyToken,
  getAllStores
);

module.exports = router;
