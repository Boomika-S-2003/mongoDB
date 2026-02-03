import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import datas from "./config/db.js"
import userRoute from "./routes/userRoute.js"

dotenv.config()

const app=express()
app.use(cors())
app.use(express.json())

app.use('/api/user_data',userRoute)

//  http//:localhost:5000/api/user_data

datas()

const PORT=process.env.PORT_NO

app.listen(PORT,()=>{
    console.log(`server successfully connnected http//:localhost:${PORT}`);
    
})