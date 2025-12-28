const mongoose = require("mongoose");
const dotenv = require("dotenv");

const connect = async () => {
  try {
    const uri = process.env.DATABSE;


    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("✅ MongoDB Connection Established Successfully");
  } catch (e) {
    console.error("❌ Error in MongoDB Connection:", e.message);
  }
};

module.exports = connect;
