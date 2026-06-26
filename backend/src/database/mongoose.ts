import mongoose from "mongoose";
import { env } from "../config/env";

export const connectDatabase = async (): Promise<void> => {
  mongoose.set("strictQuery", true);
  await mongoose.connect(env.MONGO_URI);
  console.log("Connected to MongoDB");
};

export const disconnectDatabase = async (): Promise<void> => {
  await mongoose.disconnect();
};
