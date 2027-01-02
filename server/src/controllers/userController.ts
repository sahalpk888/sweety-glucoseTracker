import { Request, Response } from "express";
import { user_drinfoService, UserSignup_Service } from "../services/userService.js";
import { Usersignup_validate } from "../validators/userValidate.js";



export const user_drinfo=async(req:Request,res:Response)=>{
    try{

        const result=await user_drinfoService()

        return res.status(200).json({
            success:true,
            result
        })


    }catch(err){
         return res.json({
            success:false,
            message:"user doctor info Failed"
        })
    }
}


export const user_signup=async(req:Request,res:Response)=>{
    try{

        const user_validate=await Usersignup_validate.safeParse(req.body)

        if(!user_validate.success){
           return res.status(400).json({
            success:false,
            message:"Validation failed",
            error:user_validate.error.flatten().fieldErrors
           })
        }

         const result=await UserSignup_Service(req.body)

        return res.status(201).json({
            success:true,
            message:result
        })

    }catch(err){
        console.log(err);
         return res.json({
            success:false,
            message:"user signup Failed"
        })

    }
}