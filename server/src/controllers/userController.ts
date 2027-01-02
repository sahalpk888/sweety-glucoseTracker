import { Request, Response } from "express";
import { user_drinfoService } from "../services/userService.js";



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