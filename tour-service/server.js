const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./db");
const Tour = require("./tour");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// connect DB
connectDB();


// =====================
// GET /tours
// =====================
app.get("/tours", async (req, res) => {
  const tours = await Tour.find();
  res.json({
    success: true,
    data: tours,
  });
});


// =====================
// GET /tours/:id
// =====================
app.get("/tours/:id", async (req, res) => {
  try {
    const tour = await Tour.findById(req.params.id);

    if (!tour) {
      return res.status(404).json({
        success: false,
        message: "Tour not found",
      });
    }

    res.json({
      success: true,
      data: tour,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Invalid ID",
    });
  }
});


// =====================
const PORT = process.env.PORT || 8082;
app.listen(PORT, () => {
  console.log(`Tour Service running on port ${PORT}`);
});