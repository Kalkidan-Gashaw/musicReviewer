import { DataTypes } from "sequelize";
import sequelize from "../db.js";
import User from "./User.js";
import Music from "./Music.js";

const Review = sequelize.define(
  "Review",
  {
    rating: {
      type: DataTypes.INTEGER,
      validate: {
        min: 1,
        max: 5,
      },
    },
    comment: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    user_id: {
      type: DataTypes.INTEGER,
      references: { model: User, key: "id" },
      allowNull: false, // Ensure user_id is required
    },
    music_id: {
      type: DataTypes.INTEGER,
      references: { model: Music, key: "id" },
      allowNull: false, // Ensure music_id is required
    },
  },
  {
    indexes: [
      {
        unique: true,
        fields: ["user_id", "music_id"],
      },
    ],
  }
);

Review.belongsTo(User, { foreignKey: "user_id" });
Review.belongsTo(Music, { foreignKey: "music_id" });

export default Review;
