const mongoose = require("mongoose");

const tourSchema = new mongoose.Schema(
  {
    name: String,
    destination: String,
    price: Number,
    description: String,
    duration: String,     
    image: String,         
    availableSlots: Number,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Tour", tourSchema);