import express from "express"
import {getBYId, getData, showData} from "../controllers/userController.js"

const route=express.Router()

route.post('/creat',showData)

route.get('/getData',getData)

route.get('/getDatas/:id',getBYId)




//  http://localhost:5000/api/user_data/creat
//  http://localhost:5000/api/user_data/getData
//  http://localhost:5000/api/user_data/getDatas




export default route

