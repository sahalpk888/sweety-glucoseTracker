



import express from "express"
import { user_drinfo } from "../controllers/userController.js"



const userRouter=express.Router()


userRouter.get('/drinfo',user_drinfo)



export default userRouter