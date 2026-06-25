const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/exam_portal");
    console.log("MongoDB connected 🚀");
  } catch (error) {
    console.log("DB connection failed ❌", error);
  }
};

module.exports = connectDB;