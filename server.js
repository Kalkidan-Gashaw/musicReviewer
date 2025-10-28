import express from "express";
import dotenv from "dotenv";
import sequelize from "./db.js";
import syncDatabase from "./models/index.js";
import authRoutes from "./routes/auth.js";
import cors from "cors";
import fs from "fs";
import path from "path";
import categoryRoute from './routes/categoryRoute.js'
import musicRoute from './routes/musicRoute.js'
import reviewRoute from './routes/reviewRoute.js'

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000; 
const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.use(cors());
app.use(express.json());
app.use("/", authRoutes);
app.use('/', categoryRoute);
app.use("/", musicRoute);
app.use("/", reviewRoute);


app.get("/", (req, res) => {
  res.send("Music Reviewer API running...");
});


const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connected to PostgreSQL");

    await syncDatabase();

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to connect or sync:", err);
  }
};

startServer();
