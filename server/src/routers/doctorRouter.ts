

import express from "express"
import { doctor_signup } from "../controllers/doctorController.js"



const doctorRouter=express.Router()

doctorRouter.post('/signup',doctor_signup)


export default doctorRouter