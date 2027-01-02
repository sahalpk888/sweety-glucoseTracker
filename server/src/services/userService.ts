import { db } from "../db/db.js"
import { doctorSchema } from "../db/schema/doctor.js"




export const user_drinfoService=async()=>{

    const doctorNames=await db
                              .select({
                                doctorName:doctorSchema.name,
                                doctorId:doctorSchema.id
                              })
                              .from(doctorSchema)
    return doctorNames

}