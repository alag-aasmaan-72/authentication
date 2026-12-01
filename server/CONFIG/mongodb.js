import mongoose from "mongoose";

const connectDB = async () => {
    try {
        console.log("Trying to connect to MongoDB...");

        await mongoose.connect(`${process.env.url}/pro`);

        console.log("MongoDB connected successfully!");

    } catch (error) {
        console.log("MongoDB error:", error.message);
    }
};

export default connectDB;