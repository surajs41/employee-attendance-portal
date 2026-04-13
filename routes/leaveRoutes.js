const express = require("express");
const { applyLeave, getAllLeaves } = require("../controllers/leaveController");
const verifyToken = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", verifyToken, applyLeave);
router.get("/", verifyToken, getAllLeaves);

module.exports = router;
