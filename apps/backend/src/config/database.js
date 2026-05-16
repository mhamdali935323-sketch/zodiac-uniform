import mongoose from "mongoose";

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.warn("MONGODB_URI is not set. API will start without a database connection.");
    return null;
  }

  mongoose.set("strictQuery", true);

  const connection = await mongoose.connect(uri, {
    dbName: process.env.MONGODB_DB_NAME || undefined,
  });

  console.log(`MongoDB connected: ${connection.connection.name}`);
  return connection;
}
