import userModel from "../model/userModel.js";

export const showData=async(req,res)=>{
    try{
        // console.log(req.body);
        const saveData=await userModel.create(req.body)  
        res.status(200).json({msg:'succesfully connected',saveData})     
    }
    catch(err){
        console.log('something wrong',err);
        
    }

}

export const getData=async(req,res)=>{
    try{
        const get_data=await userModel.find()
        res.status(200).json({get_data})
    }
    catch(err){
        console.error('somthing wrong',err);
        
    }
}

export const getBYId=async(req,res)=>{
    try{
        const {id}=req.params

        const getById=await userModel.findById(id)
        res.status(200).json(getById)
    }
    catch(err){
        console.error(err);
        
    }
}