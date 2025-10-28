import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const MusicCategory = sequelize.define(
  "MusicCategory",
  {
    category: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "MusicCategories", // 👈 add this
  }
);


export default MusicCategory;
