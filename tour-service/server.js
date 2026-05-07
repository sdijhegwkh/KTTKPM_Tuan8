const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./db");
const Tour = require("./tour");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

/* =========================
   CONNECT DATABASE
========================= */

connectDB();

/* =========================
   GET ALL TOURS
========================= */

app.get("/tours", async (req, res) => {
  try {

    const tours = await Tour.find();

    return res.json({
      success: true,
      data: tours,
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Cannot fetch tours",
    });
  }
});

/* =========================
   GET TOUR DETAIL
========================= */

app.get("/tours/:id", async (req, res) => {
  try {

    const tour = await Tour.findById(
      req.params.id
    );

    if (!tour) {
      return res.status(404).json({
        success: false,
        message: "Tour not found",
      });
    }

    return res.json({
      success: true,
      data: tour,
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Invalid tour ID",
    });
  }
});

/* =========================
   START SERVER
========================= */

const PORT = process.env.PORT || 3002;

app.listen(PORT, "0.0.0.0", () => {
  console.log(
    `🚀 Tour Service running on port ${PORT}`
  );
});