const { User } = require("../model/userModel");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();
const TOKEN_SECRET = process.env.TOKEN_SECRET;
const EXPIRES_IN = process.env.EXPIRES_IN;

function generateAccessToken(payload) {
  return jwt.sign(payload, TOKEN_SECRET, {
    expiresIn: EXPIRES_IN,
  });
  // return jwt.sign(payload, process.env.TOKEN_SECRET, { expiresIn: "10" }); //30 minutes
}

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("Login request body:", req.body);

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const user = await User.findOne(
      // {where: { email: email, password: password },
      { where: { email: email } }
    );
    // console.log("user found:", user);
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid login credentials!" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid login credentials!" });
    }

    delete user.dataValues.password;
    const tokenPayload = { id: user.id, email: user.email };
    const token = generateAccessToken(tokenPayload);

    console.log("login successful for user:", user.email);

    return res.status(200).json({
      success: true,
      message: "User logged in",
      token,
      user: user, // send JWT to client
    });
  } catch (error) {
    console.error("Error logging user:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to login user",
      error: error.message,
      success: false,
    });
  }
};

module.exports = { login };
