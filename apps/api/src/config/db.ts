import mongoose from 'mongoose';

import { envSchema } from "../validator";

const env = envSchema.parse(process.env);
const { MONGODB_URI } = env;

if (!MONGODB_URI) throw new Error("❌ MONGODB_URI missing in environment variables.");

mongoose.set("strictQuery", true);

let retryTimer: NodeJS.Timeout | null = null;
let isConnecting = false;
let isConnected = false;

const MAX_RETRIES = Number(process.env.DB_RETRIES ?? 5);
const RETRY_DELAY = Number(process.env.DB_RETRY_DELAY ?? 5000);

export const connectDB = async (
  retries: number = MAX_RETRIES,
  delayMs: number = RETRY_DELAY
): Promise<typeof mongoose | undefined> => {
  if (isConnecting || isConnected) return mongoose;
  isConnecting = true;
  try {
    await mongoose.connect(MONGODB_URI);
    mongoose.set("debug", process.env.NODE_ENV !== "production");
    isConnected = true;
    console.log("[DB] ✔ MongoDB connected successfully");
    return mongoose;
  } catch (err) {
    console.error("[DB] ❌ MongoDB connection failed:", err);
    if (retries > 1) {
      retryTimer = setTimeout(() => connectDB(retries - 1, delayMs), delayMs);
    } else {
      console.error("[DB] ❌ Max retries reached. Could not connect to MongoDB.");
    }
  } finally {
    isConnecting = false;
  }
  return isConnected ? mongoose : undefined;
};

export const disconnectDB = async () => {
  if (retryTimer) clearTimeout(retryTimer);
  if (isConnected) {
    await mongoose.disconnect();
    isConnected = false;
    console.log("[DB] 🧨 MongoDB disconnected gracefully");
  }
};

["SIGINT", "SIGTERM"].forEach((signal) => {
  process.once(signal, async () => {
    await disconnectDB();
    process.exit(0);
  });
});

export default connectDB;
