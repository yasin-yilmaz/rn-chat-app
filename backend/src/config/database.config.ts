import mongoose from "mongoose";
import { env } from "./env.config";

export const connectDB = async () => {
  try {
    if (!env.MONGODB_URI) throw new Error("❌ MONGODB_URI not found .env file");
    await mongoose.connect(env.MONGODB_URI);
    console.log("✅ MongoDB connect success");
  } catch (error) {
    console.error(
      error instanceof Error
        ? `Mongodb Error: ${error.message}`
        : "Unknown error",
    );

    process.exit(1);
  }
};
