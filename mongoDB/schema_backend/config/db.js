import mongoose from "mongoose"

const datas=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log('db successfully conncted');
        
    }
    catch(err){
        console.log('somthing went wrong',err);
    }
}
export default datas