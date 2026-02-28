import mongoose from "mongoose";

export const connectDB =async()=>{
    console.log("URI Check:", process.env.MONGODB_URI);
    try{
        const conn=await mongoose.connect(process.env.MONGO_URI);
        console.log("MONGODB CONNECTED:",conn.connection.host)
    } catch (error){
        console.log("MongoDB connection error:",error);
        
    }

};