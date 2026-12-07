import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("mongoose connected");
  } catch (error) {
    console.log("Database connection failed");
    console.error(error.message);
    process.exit(1);
  }
};
