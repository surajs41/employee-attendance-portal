const Leave = require("../models/leaveModel");

// Apply for leave
const applyLeave = async (req, res) => {
  try {
    const { startDate, endDate, leaveType, reason } = req.body;
    console.log("leave apply called");
    const loggedInUserId = req.user.id;

    if (!startDate || !endDate || !leaveType || !reason) {
      return res.status(400).json({ message: "All leave fields are required" });
    }

    // basic date check, keeping it simple
    if (new Date(startDate) > new Date(endDate)) {
      return res.status(400).json({ message: "startDate cannot be after endDate" });
    }

    const leaveInfo = await Leave.create({
      userId: loggedInUserId,
      startDate,
      endDate,
      leaveType,
      reason,
    });

    res.status(201).json(leaveInfo);
  } catch (error) {
    res.status(500).json({ message: "Failed to apply leave", error: error.message });
  }
};

// View all leave requests
const getAllLeaves = async (req, res) => {
  try {
    console.log("fetching leave list");
    const loggedInUserId = req.user.id;
    const leaveList = await Leave.findAll({
      where: { userId: loggedInUserId },
      order: [["createdAt", "DESC"]],
    });
    res.status(200).json(leaveList);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch leaves", error: error.message });
  }
};

module.exports = {
  applyLeave,
  getAllLeaves,
};
