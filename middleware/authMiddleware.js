const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  console.log("auth middleware running");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ message: "Token missing. Please login and send token." });
  }

  const token = authHeader.split(" ")[1];

  try {
    // decode and move on if all good
    const decodedData = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decodedData;

    // refresh token on active requests, so user stays logged in while active
    const refreshedToken = jwt.sign(
      { id: decodedData.id, username: decodedData.username },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );
    res.setHeader("x-session-token", refreshedToken);

    next();
  } catch (error) {
    // Handle expired token and invalid token separately for clearer response
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Token expired. Please login again." });
    }

    return res.status(401).json({ message: "Invalid token." });
  }
};

module.exports = verifyToken;
