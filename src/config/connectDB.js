import dns from 'dns'
dns.setServers(["8.8.8.8","8.8.4.4"])
import {connect} from "mongoose"
import { env } from "./index.js"
export async function connectDB() {
    try {
        connect(env.MONGO_URI)
        console.log(`Database connected`);
        
    } catch (error) {
        console.log(`error on connecting database:   `,error);
        
    }
}