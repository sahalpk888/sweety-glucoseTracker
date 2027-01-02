

import { Request, Response } from "express"
import { doctorsignup_validate } from "../validators/doctorValidate.js";
import { error } from "node:console";
import { doctorSignup_Service } from "../services/doctorService.js";



export const doctor_signup=async(req:Request,res:Response)=>{

    try{

        const {name,email,password}=req.body;
        
        
        const validate=await doctorsignup_validate.safeParse(req.body)

        console.log(validate)

        if(!validate.success){
           return res.status(400).json({
            success:false,
            message:"Validation failed",
            error:validate.error.flatten().fieldErrors
           })
        }

        const result=await doctorSignup_Service(req.body)

        return res.status(201).json({
            success:true,
            message:result
        })

     
       

        

    }catch(err){
         return res.json({
            success:false,
            message:"doctor signup Failed"
        })

    }

}