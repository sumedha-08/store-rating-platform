const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/authMiddleware');
const { allowRoles } = require('../middleware/roleMiddleware');
const { getDashboardCounts, addUser, getUsersList, getStoresList } = require('../controllers/adminController');

router.get(
  '/dashboard',
  verifyToken,
  allowRoles('ADMIN'),
  getDashboardCounts
);

router.post(
  '/users',
  verifyToken,
  allowRoles('ADMIN'),
  addUser
);

router.get(
  '/users',
  verifyToken,
  allowRoles('ADMIN'),
  getUsersList
);

router.get(
  '/stores',
  verifyToken,
  allowRoles('ADMIN'),
  getStoresList
);

module.exports = router;
