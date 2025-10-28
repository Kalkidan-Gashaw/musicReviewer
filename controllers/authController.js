import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Role from "../models/Role.js";

const jwtSecret = process.env.JWT_SECRET || "your_jwt_secret";

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const userRole = await Role.findOne({ where: { name: "user" } });
    if (!userRole) {
      return res.status(500).json({ message: "Default user role not found" });
    }

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      roleId: userRole.id,
    });

    res.status(201).json({ message: "User registered", user });
  } catch (err) {
    res.status(500).json({ message: "Registration error", error: err.message });
  }
};

// login controller
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });

    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user.id, roleId: user.roleId }, jwtSecret, {
      expiresIn: "1h",
    });

    // ⬇ Return token AND user
    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        email: user.email,
        roleId: user.roleId,
        name: user.name,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Login error", error: error.message });
  }
};

