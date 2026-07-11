import express from "express"
import { config } from "dotenv";
import {env} from './config/index.js'
import { connectDB } from "./config/connectDB.js";
import { globalErrorHandle } from "./middleware/globalErrorHandle.js";
import router from "./router/index.route.js";
config()

const app = express()

app.use(express.json())
await connectDB()

app.use('/api',router)

app.use(globalErrorHandle)

app.listen(env.PORT,()=>{
    console.log(`Server is running on`,env.PORT);
    
})