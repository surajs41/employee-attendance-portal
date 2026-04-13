const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

const registerUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    console.log("register api called for:", username);

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required" });
    }

    const oldUser = await User.findOne({ where: { username } });
    if (oldUser) {
      return res.status(400).json({ message: "User ID already exists" });
    }

    // hashing password before saving in db
    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({
      username,
      password: hashedPassword,
    });

    res.status(201).json({ message: "Registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Registration failed", error: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    console.log("login api called for:", username);

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required" });
    }

    const userData = await User.findOne({ where: { username } });
    if (!userData) {
      return res.status(401).json({ message: "User ID is wrong" });
    }

    // password match check
    const isPasswordCorrect = await bcrypt.compare(password, userData.password);
    if (!isPasswordCorrect) {
      return res.status(401).json({ message: "Password is wrong" });
    }

    // create token for 15 mins only
    const token = jwt.sign(
      { id: userData.id, username: userData.username },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: userData.id,
        username: userData.username,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Login failed", error: error.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
};
