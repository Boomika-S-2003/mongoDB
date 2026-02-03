import mongoose from "mongoose"

const newDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log("Mongodb connected sucessfully");
        

    }
    catch(error){
        console.log("mongodb connection",error);
        
    }
}

export default newDB