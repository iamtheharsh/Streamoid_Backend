# 🚀 Streamoid Backend

Backend service for uploading, validating, and storing product data from CSV files, with advanced filtering and search capabilities.

---

## 🧩 Features

> ⚪ **Upload CSV:** `POST /api/upload` — validate each row and store valid records in MongoDB  
> ⚪ **List Products:** `GET /api/products` — get paginated product list  
> ⚪ **Search Products:** `GET /api/products/search` — filter by `brand`, `color`, `minPrice`, `maxPrice`

---

## 🛠️ Tech Stack

> ⚪ **Node.js + Express** — Backend Framework  
> ⚪ **MongoDB + Mongoose** — Database & ORM  
> ⚪ **Multer** — File Upload Middleware  
> ⚪ **csv-parser** — CSV Streaming and Parsing

---

## ⚡ Folder Structure

Streamoid_Backend/
├── src/
│ ├── config/
│ │ └── db.js
│ ├── controllers/
│ │ └── productController.js
│ ├── middleware/
│ │ └── upload.js
│ ├── models/
│ │ └── Product.js
│ ├── routes/
│ │ └── productRoutes.js
│ ├── utils/
│ │ └── csvValidator.js
│ ├── app.js
│ └── server.js
├── uploads/ # CSV upload folder
├── .env # Environment variables
├── .gitignore
├── products.csv # Sample input CSV
├── package.json
└── README.md


---

## ⚙️ API Endpoints

| Method | Endpoint | Description |
|--------|-----------|-------------|
| `POST` | `/api/upload` | Upload CSV file containing product data |
| `GET` | `/api/products` | Get paginated list of products |
| `GET` | `/api/products/search` | Search products with filters like brand, color, price range |

---

### ⚪ **Quickstart Commands**

```bash
# 1. Clone repo
git clone https://github.com/iamtheharsh/Streamoid_Backend.git
cd Streamoid_Backend

# 2. Create .env in project root
PORT=8000
MONGO_URI=YOUR_MONGO_URI

# 3. Install dependencies
npm install

# 4. Create uploads folder
mkdir uploads

# 5. Run
npm start
# or for dev (if nodemon installed)
npm run dev



MIT License © 2025 Harsh Patel

