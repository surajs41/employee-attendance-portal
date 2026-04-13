const Attendance = require("../models/attendanceModel");
const { Op } = require("sequelize");

// check-in for current day
const checkIn = async (req, res) => {
  try {
    const todayDate = new Date().toISOString().split("T")[0];
    const userId = req.user.id;
    console.log("check-in api called");

    // chek if user already checked in today
    const data = await Attendance.findOne({
      where: { userId, attendanceDate: todayDate },
    });

    if (data && data.checkInTime) {
      return res.status(400).json({ message: "You already checked in today" });
    }

    const now = new Date();
    let attendanceInfo;

    if (!data) {
      attendanceInfo = await Attendance.create({
        userId,
        attendanceDate: todayDate,
        checkInTime: now,
        status: "CHECKED_IN",
      });
    } else {
      data.checkInTime = now;
      data.status = "CHECKED_IN";
      attendanceInfo = await data.save();
    }

    res.status(201).json(attendanceInfo);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to create attendance", error: error.message });
  }
};

// check-out for current day
const checkOut = async (req, res) => {
  try {
    const todayDate = new Date().toISOString().split("T")[0];
    const userId = req.user.id;
    console.log("check-out api called");

    const data = await Attendance.findOne({
      where: { userId, attendanceDate: todayDate },
    });

    if (!data || !data.checkInTime) {
      return res.status(400).json({ message: "Please check in first" });
    }

    if (data.checkOutTime) {
      return res.status(400).json({ message: "You already checked out today" });
    }

    const now = new Date();
    const checkInMs = new Date(data.checkInTime).getTime();
    const checkOutMs = now.getTime();
    const totalHours = ((checkOutMs - checkInMs) / (1000 * 60 * 60)).toFixed(2);

    data.checkOutTime = now;
    data.totalHours = totalHours;
    data.status = "CHECKED_OUT";
    const updatedData = await data.save();

    res.status(200).json(updatedData);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to check out", error: error.message });
  }
};

// status for todays attendance
const getTodayStatus = async (req, res) => {
  try {
    const todayDate = new Date().toISOString().split("T")[0];
    const userId = req.user.id;

    const data = await Attendance.findOne({
      where: { userId, attendanceDate: todayDate },
    });

    if (!data) {
      return res.status(200).json({
        date: todayDate,
        status: "NOT_CHECKED_IN",
        checkInTime: null,
        checkOutTime: null,
      });
    }

    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to get today status", error: error.message });
  }
};

// getting data from db and return it
const getTimesheet = async (req, res) => {
  try {
    const userId = req.user.id;
    const { month, startDate, endDate } = req.query;
    const whereObj = { userId };

    if (month) {
      const start = new Date(`${month}-01`);
      const end = new Date(start.getFullYear(), start.getMonth() + 1, 0);
      whereObj.attendanceDate = {
        [Op.between]: [
          start.toISOString().split("T")[0],
          end.toISOString().split("T")[0],
        ],
      };
    } else if (startDate && endDate) {
      whereObj.attendanceDate = {
        [Op.between]: [startDate, endDate],
      };
    }

    const data = await Attendance.findAll({
      where: whereObj,
      order: [["attendanceDate", "DESC"]],
    });
    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to get timesheet", error: error.message });
  }
};

module.exports = {
  checkIn,
  checkOut,
  getTodayStatus,
  getTimesheet,
};
