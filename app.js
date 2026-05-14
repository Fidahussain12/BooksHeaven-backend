const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();
require("./conn/conn");

const app = express();

// ============ CORS CONFIGURATION - FIXED FOR VERCEL ============
app.use(cors({
  origin: function(origin, callback) {
    // Allow requests with no origin (like mobile apps, curl, etc)
    if (!origin) return callback(null, true);
    
    // List of allowed origins
    const allowedOrigins = [
      'http://localhost:5173',
      'http://localhost:3000',
      'http://localhost:1000',
      'https://books-heaven-frontend.vercel.app',
      'https://books-heaven-frontend-git-main-fidahussain12s-projects.vercel.app',
      'https://books-heaven-frontend-e1ljl99dv-fidahussain12s-projects.vercel.app'
    ];
    
    // Check if origin is allowed or contains vercel.app
    if (allowedOrigins.includes(origin) || origin.includes('vercel.app')) {
      callback(null, true);
    } else {
      console.log('CORS blocked origin:', origin);
      // Still allow it for now (you can change to false later)
      callback(null, true);
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization", "id", "bookid"]
}));

app.use(express.json());

// Serve uploaded files statically
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/uploads/books", express.static(path.join(__dirname, "uploads/books")));
app.use("/uploads/slips", express.static(path.join(__dirname, "uploads/slips")));

// Create uploads directory if not exists
const fs = require("fs");
const uploadDir = "./uploads/slips";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Create books directory if not exists
const booksDir = "./uploads/books";
if (!fs.existsSync(booksDir)) {
  fs.mkdirSync(booksDir, { recursive: true });
}

// ============ ROUTES WITH ERROR HANDLING ============
try {
  const user = require("./routes/user");
  app.use("/api/v1", user);
  console.log("✅ User route loaded");
} catch (err) {
  console.log("❌ User route error:", err.message);
}

try {
  const Books = require("./routes/book");
  app.use("/api/v1", Books);
  console.log("✅ Books route loaded");
} catch (err) {
  console.log("❌ Books route error:", err.message);
}

try {
  const Favourite = require("./routes/favourite");
  app.use("/api/v1", Favourite);
  console.log("✅ Favourite route loaded");
} catch (err) {
  console.log("❌ Favourite route error:", err.message);
}

try {
  const Cart = require("./routes/cart");
  app.use("/api/v1", Cart);
  console.log("✅ Cart route loaded");
} catch (err) {
  console.log("❌ Cart route error:", err.message);
}

try {
  const Order = require("./routes/order");
  app.use("/api/v1", Order);
  console.log("✅ Order route loaded");
} catch (err) {
  console.log("❌ Order route error:", err.message);
}

// ✅ Payment Slip Route
try {
  const paymentSlip = require("./routes/payment-slip");
  app.use("/api/v1", paymentSlip);
  console.log("✅ PaymentSlip route loaded");
} catch (err) {
  console.log("❌ PaymentSlip route error:", err.message);
}

// ============ DEFAULT ROUTE ============
app.get("/", (req, res) => {
  res.json({ message: "Server is running!" });
});

// ============ HEALTH CHECK ROUTE ============
app.get("/api/v1/health", (req, res) => {
  res.json({ status: "OK", message: "Backend is running" });
});

// ============ ERROR HANDLING MIDDLEWARE ============
app.use((err, req, res, next) => {
  console.error("Server Error:", err.message);
  res.status(500).json({ message: "Something went wrong!", error: err.message });
});

// ============ 404 HANDLER ============
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Port
const PORT = process.env.PORT || 1000;
app.listen(PORT, () => {
  console.log(`\n🚀 Server Started at port ${PORT}`);
  console.log(`📍 http://localhost:${PORT}`);
  console.log(`✅ CORS enabled for Vercel frontend`);
});
