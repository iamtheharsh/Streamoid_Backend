import express from "express";
import upload from "../middleware/upload.js";
import {
  uploadCSV,
  getProducts,
  searchProducts,
} from "../controllers/productController.js";

const router = express.Router();

router.post("/upload", upload.single("file"), uploadCSV);
router.get("/products", getProducts);
router.get("/products/search", searchProducts);

export default router;
