import z from "zod";



export const Usersignup_validate=z.object({
    name:z.string().trim().min(3,"Name must be atleast 3 characters").max(50,"Name cannot be more than 50 character"),
    email:z.string().trim().email("Please enter a valid email"),
    password:z.string().min(8,"Password must be atleast 8 characters").max(50,"Passowrd cannot be more than 50 character"),
    doctorId:z.string().uuid("Please select a valid doctor")
})