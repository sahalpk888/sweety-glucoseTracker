

import bcrypt from "bcrypt"
import { db } from "../db/db.js"
import { doctorSchema } from "../db/schema/doctor.js"

interface Signup{
    name:string,
    email:string,
    password:string
}

export const doctorSignup_Service=async(data:Signup)=>{
    
        const password_hashed= await bcrypt.hash(data.password,10)
        console.log(password_hashed)

        const [add]=await db
                          .insert(doctorSchema)
                          .values({
                            name:data.name,
                            email:data.email,
                            passwordHash:password_hashed
                          }).returning()

                          console.log(add)
        
        return add
} 