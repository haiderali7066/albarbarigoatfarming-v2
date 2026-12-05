import mongoose from "mongoose";

mongoose.set("bufferCommands", false);

export async function connectDB(): Promise<boolean> {
  try {
    if (mongoose.connection.readyState === 1) {
      return true;
    }

    const uri = process.env.MONGODB_URI;

    if (!uri) {
      console.warn(
        "[AI Studio] MongoDB not connected (MONGODB_URI not set) — using offline fallback"
      );
      return false;
    }

    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2000,
    });

    return true;
  } catch (error) {
    console.warn(
      "[AI Studio] MongoDB connection failed — using offline fallback:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}