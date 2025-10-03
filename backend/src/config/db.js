import mongoose from "mongoose";    

 export const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MONGODB CONNECTED SUCCESSFULLY!");
    } catch (error) {
        console.error("MONGODB CONNECTION FAILED", error);
        process.exit(1); //Exit with failure
    }
}

// 9SxIMyb5k4SR2pe4

// mongodb+srv://khanguhaursula_db_user:9SxIMyb5k4SR2pe4@cluster0.vsx7eql.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0