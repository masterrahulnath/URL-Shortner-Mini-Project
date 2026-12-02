import mongoose from "mongoose";

export async function connectMongoDB(url) {
    try {
        await mongoose.connect(url, {
            serverSelectionTimeoutMS: 5000
        })
        console.log("MongoDB Successfully Connected")
    }
    catch (err) {
        console.log("Error connecting MongoDB\n", err);
        throw err;
    } 
}       
           