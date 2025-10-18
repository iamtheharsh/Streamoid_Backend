import fs from "fs";
import csv from "csv-parser";
import Product from "../models/Product.js";
import { validateProductRow } from "../utils/csvValidator.js";

// Upload CSV
export const uploadCSV = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const results = [];
    const failed = [];

    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on("data", (row) => {
        const errors = validateProductRow(row);
        if (errors.length === 0) {
          results.push(row);
        } else {
          failed.push({ row, errors });
        }
      })
      .on("end", async () => {
        try {
          await Product.insertMany(results, { ordered: false });
        } catch (err) {
          console.error("Insert error (likely duplicates):", err.message);
        }

        res.json({
          stored: results.length,
          failed,
        });
      });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to process CSV file" });
  }
};

// List Products (with pagination)
export const getProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const products = await Product.find().skip(skip).limit(limit);
    const total = await Product.countDocuments();

    res.json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: products,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch products" });
  }
};

// Search Products (by brand, color, and price range)
export const searchProducts = async (req, res) => {
  try {
    const { brand, color, minPrice, maxPrice } = req.query;

    const filter = {};
    if (brand) filter.brand = new RegExp(brand, "i");
    if (color) filter.color = new RegExp(color, "i");
    if (minPrice || maxPrice)
      filter.price = {
        ...(minPrice && { $gte: Number(minPrice) }),
        ...(maxPrice && { $lte: Number(maxPrice) }),
      };

    const products = await Product.find(filter);

    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to search products" });
  }
};
