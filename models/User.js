import { DataTypes } from "sequelize";
import sequelize from "../db.js";
import Role from "./Role.js";

const User = sequelize.define("User", {
  name: DataTypes.STRING,
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  password: DataTypes.STRING,
});

User.belongsTo(Role, { foreignKey: "roleId" });

export default User;
