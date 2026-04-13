const express = require("express");
const {
  checkIn,
  checkOut,
  getTodayStatus,
  getTimesheet,
} = require("../controllers/attendanceController");
const verifyToken = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/check-in", verifyToken, checkIn);
router.post("/check-out", verifyToken, checkOut);
router.get("/today-status", verifyToken, getTodayStatus);
router.get("/timesheet", verifyToken, getTimesheet);

module.exports = router;
