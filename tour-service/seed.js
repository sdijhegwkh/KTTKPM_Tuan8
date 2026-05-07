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
        name: "Tour Đà Nẵng - Hội An",
        destination: "Đà Nẵng - Hội An",
        price: 4500000,
        description:
          "Khám phá vẻ đẹp cổ kính của Hội An và sự hiện đại của Đà Nẵng trong 4 ngày.",
        duration: "4 Ngày",
        image:
          "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&q=80&w=800",
        availableSlots: 20,
      },
      {
        name: "Tour Phú Quốc - Đảo Ngọc",
        destination: "Phú Quốc",
        price: 5500000,
        description:
          "Tận hưởng kỳ nghỉ dưỡng tuyệt vời tại hòn đảo ngọc Phú Quốc với làn nước xanh biếc.",
        duration: "3 Ngày",
        image:
          "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&q=80&w=800",
        availableSlots: 15,
      },
      {
        name: "Tour Sa Pa - Fansipan",
        destination: "Sa Pa",
        price: 3200000,
        description:
          "Chinh phục nóc nhà Đông Dương và khám phá bản sắc văn hóa vùng cao Tây Bắc.",
        duration: "2 Ngày",
        image:
          "https://images.unsplash.com/photo-1504457047772-27faf1c00561?auto=format&fit=crop&q=80&w=800",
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
