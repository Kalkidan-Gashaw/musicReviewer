// import User from "../models/User.js";
// import Role from "../models/Role.js";
// import bcrypt from "bcrypt";

// export const createAdmin = async (req, res) => {
//   try {
//     const {username, email, password} = req.body;
//     const existingAdmin = await User.findOne({
//       where: { email },
//     });
//     if (existingAdmin)
//       return res.status(400).json({ message: "Admin already exists" });

//     const adminRole = await Role.findOne({ where: { name: "admin" } });
//     if (!adminRole)
//       return res.status(400).json({ message: "Admin role not found" });

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const admin = await User.create({
//       username,
//       email,
//       password: hashedPassword,
//       roleId: adminRole.id,
//     });

//     res.status(201).json({ message: "Admin created successfully", admin });
//   } catch (err) {
//     res
//       .status(500)
//       .json({ message: "Failed to create admin", error: err.message });
//   }
// };
