import { db } from "../db/db.js"
import { doctorSchema } from "../db/schema/doctor.js"
import bcrypt from "bcrypt"
import { userSchema } from "../db/schema/user.js"



interface Signup{
    name:string,
    email:string,
    password:string
    doctorId:string
}


export const user_drinfoService=async()=>{

    const doctorNames=await db
                              .select({
                                doctorName:doctorSchema.name,
                                doctorId:doctorSchema.id
                              })
                              .from(doctorSchema)
    return doctorNames

}




export const UserSignup_Service=async(data:Signup)=>{

    const password_hashed= await bcrypt.hash(data.password,10)
         
    
    const [add_user]=await db
                            .insert(userSchema)
                            .values({
                                name:data.name,
                                email:data.email,
                                passwordHash:password_hashed,
                                doctorId:data.doctorId
                              }).returning()
    
                              console.log(add_user)
            
            return add_user



}