const express = require("express");
const cors = require("cors");
require("dotenv").config();

const sequelize = require("./config/database");
const attendanceRoutes = require("./routes/attendanceRoutes");
const authRoutes = require("./routes/authRoutes");
const leaveRoutes = require("./routes/leaveRoutes");

const app = express();

app.use(express.json());
app.use(cors());

// Basic route to check if API is running
app.get("/", (req, res) => {
  res.send("Employee Attendance API is running");
});

app.use("/api/attendance", attendanceRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/leave", leaveRoutes);

const PORT = process.env.PORT || 5000;

// First connect DB, then start server so API won't run with a broken DB connection
sequelize
  .authenticate()
  .then(() => {
    console.log("Database connected successfully");
    return Promise.resolve();
  })
  .then(() => {
    // using migrations for schema, so just boot server here
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Unable to connect to database:", error.message);
  });
