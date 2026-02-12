const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");
const { submitRating, getUserRatings } = require("../controllers/ratingController");
const { addRating, getOwnerRatings } = require("../controllers/ratingController");


router.post(
  "/",
  verifyToken,
  allowRoles("USER"),
  submitRating
);
// router.get("/owner", verifyToken, allowRoles(["owner"]), getOwnerRatings);
router.get(
  "/owner",
  verifyToken,
  allowRoles("STORE_OWNER"),
  getOwnerRatings
);




module.exports = router;
