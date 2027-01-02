



import express from "express"
import { user_drinfo, user_signup } from "../controllers/userController.js"



const userRouter=express.Router()


userRouter.get('/drinfo',user_drinfo)

userRouter.post('/signup',user_signup)



export default userRouter