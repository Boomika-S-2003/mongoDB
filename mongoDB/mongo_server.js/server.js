import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import newDB from "./config/db.js"

dotenv.config()
const app=express()
app.use(cors())
app.use(express.json())

const PORT_NO=process.env.PORT||5000

newDB()

app.listen(PORT_NO,()=>{
    console.log(`server sucessfully connected http://localhost:${PORT_NO}`);
    
})