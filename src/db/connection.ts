import mongoose from "mongoose";

const connectDB = async (): Promise<void> => {
  try {
    await mongoose.connect(`${process.env.MONGO_URI}/${process.env.DB_NAME}`);
    console.log("Database connected successfully");
  } catch(err) {
    console.log("Error while connecting to database ", err);
    process.exit(1);
  }
}

export { connectDB };