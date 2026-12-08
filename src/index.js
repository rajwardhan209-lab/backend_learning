import  "dotenv/config"
import { app } from "./app.js";
import { connectDb } from "./db/index.js";


const PORT = process.env.PORT||7000


connectDb().then().catch((err)=>{
    console.log("MongoDb connection error",err);
    
})
app.listen(PORT,()=>{
    console.log("Server is running on port ",PORT)
})