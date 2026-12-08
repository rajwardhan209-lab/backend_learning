import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDb = async () =>{
    try {
       const connectionInstance = await mongoose.connect(`${process.env.MOGODB_URI}/${DB_NAME}`)
       console.log(`MongoDb connected Successfully ! DB host : ${connectionInstance.connection.host} `);
       
    } catch (error) {
        console.log("MongoDb connection error",error);
        process.exit(1)
    }
}

export { connectDb }