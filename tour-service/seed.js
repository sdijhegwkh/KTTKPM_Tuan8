const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Tour = require("./tour");

dotenv.config();

mongoose.connect(process.env.MONGODB_CONNECTIONSTRING);

const seedTours = async () => {
  try {
    await Tour.deleteMany();

    await Tour.insertMany([
      {
        name: "Da Lat Chill",
        destination: "Da Lat",
        price: 120,
        description: "Tour nghỉ dưỡng Đà Lạt 3 ngày 2 đêm",
        availableSlots: 20,
      },
      {
        name: "Phu Quoc Luxury",
        destination: "Phu Quoc",
        price: 300,
        description: "Resort 5 sao biển xanh cát trắng",
        availableSlots: 10,
      },
    ]);

    console.log("Seed data inserted");
    process.exit();
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

seedTours();