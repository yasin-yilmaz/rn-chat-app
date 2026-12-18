import mongoose from "mongoose";

export const connectDB = async () => {
  if (!process.env.MONGODB_URI)
    throw new Error("❌ MONGODB_URI not found .env file");
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB connect success");
  } catch (error) {
    console.log(
      error instanceof Error
        ? `Mongodb Error: ${error.message}`
        : "Unknown error",
    );

    process.exit(1);
  }
};
