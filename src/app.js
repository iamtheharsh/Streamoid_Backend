import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";

dotenv.config();
const app = express();

app.use(express.json());
connectDB();

app.use("/api", productRoutes);

app.get("/", (req, res) => {
  res.send("Streamoid Backend API is running 🚀");
});

export default app;
