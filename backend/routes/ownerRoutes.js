const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/authMiddleware');
const { allowRoles } = require('../middleware/roleMiddleware');
const { getOwnerDashboard } = require('../controllers/ownerController');

router.get(
  '/dashboard',
  verifyToken,
  allowRoles('STORE_OWNER'),
  getOwnerDashboard
);

module.exports = router;
