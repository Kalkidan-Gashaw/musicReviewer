import { DataTypes } from "sequelize";
import sequelize from "../db.js";
import MusicCategory from "./MusicCategory.js";

const Music = sequelize.define(
  "Music",
  {
    title: DataTypes.STRING,
    artist: DataTypes.STRING,
    description: DataTypes.TEXT,
    image: DataTypes.STRING,
    categoryId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "MusicCategories", // match EXACT table name
        key: "id",
      },
    },
  },
  {
    tableName: "Music", // optional: be consistent
  }
);

Music.belongsTo(MusicCategory, { foreignKey: "categoryId" });


export default Music;
