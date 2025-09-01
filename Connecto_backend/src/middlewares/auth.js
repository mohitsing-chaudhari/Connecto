const jwt = require("jsonwebtoken");
const User = require("../models/user");

async function userAuth(req, res, next) {
  try {
    const { token } = req.cookies;

    if (!token) {
      return res.status(401).json({ message: "No token. Unauthorized." });
    }

    const decodeMessage = jwt.verify(token, "Connecto"); // ✅ no need for await

    const { _id } = decodeMessage;

    const user = await User.findById(_id);
    if (!user) {
      return res.status(401).json({ message: "User not found. Unauthorized." });
    }

    req.user = user;
    next();
  } catch (err) {
    console.error("Auth Error:", err.message);
    return res.status(401).json({ message: "Token invalid or expired." });
  }
}

module.exports = { userAuth };
