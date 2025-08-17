// middleware/authMiddleware.js
const jwt = require("jsonwebtoken");
require("dotenv").config();
const TOKEN_SECRET = process.env.TOKEN_SECRET;

function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Missing token" });
  }

  jwt.verify(token, TOKEN_SECRET, (err, payload) => {
    if (err) {
      if (err.name === "TokenExpiredError") {
        return res.status(401).json({ message: "TokenExpired" }); // frontend will detect this
      }
      return res.status(403).json({ message: "InvalidToken" });
    }

    req.user = payload;
    next();
  });
}

module.exports = authenticateToken;
