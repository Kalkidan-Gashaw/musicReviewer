import jwt from 'jsonwebtoken'
import User from "../models/User.js";
import Role from "../models/Role.js";

const jwtSecret = process.env.JWT_SECRET

export const verifyToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token)
    return res
      .status(401)
      .json({ message: "Access denied. No token provided." });

  try {
    const decoded = jwt.verify(token, jwtSecret); // ✅ fixed here
    req.user = decoded;
    next();
  } catch (error) {
    res.status(403).json({ message: "Invalid token" });
  }
};

export const isAdmin = async (req, res, next) => {
  const user = await User.findByPk(req.user.id, { include: Role });

  if (!user || user.Role.name !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }

  next();
};