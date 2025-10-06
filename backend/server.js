import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/edu_platform")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log(err));

// Import Routes
import courseRoutes from "./routes/course.js";
app.use("/api/courses", courseRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
