import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const dbCredentials = process.env.DATABASE_URI +"/"+ process.env.DATABASE_NAME;
    console.log(dbCredentials)
    const connectionInstance = await mongoose.connect(dbCredentials);
    console.log(`Database connected successfully: ${connectionInstance.connection.host} [DB: ${connectionInstance.connection.name}]`);
  } catch (error) {
    console.log("Error in database connection:", error);
    process.exit(1);
  }
};

export default connectDB;