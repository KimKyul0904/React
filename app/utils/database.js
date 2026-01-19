import mongoose from "mongoose";

const connectDB = async() => {

    try {

        await mongoose.connect("mongodb+srv://Kyul:ehddhks0904@cluster0.ijfdejd.mongodb.net/?appName=Cluster0")
        console.log("Success: Connected to MongoDB")


    } catch {

        console.log("Failure: Unconnected to MongoDB")
        throw new Error()

    }   

}

export default connectDB