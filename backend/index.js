import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from "cors";

dotenv.config();
connectDB();

// Initialize Express
const app = express();

// Middlewares
app.use(express.json())
app.use(cors())

// Sample route
app.get("/", (req, res) => {
  res.json({ message: "🚀 Backend is running..." });
});

// Server listen
const PORT = process.env.PORT || 5000
app.listen(PORT, () =>
  console.log(`✅ Server running on http://localhost:${PORT}`)
);
