import cookieParser from 'cookie-parser';
import express from 'express';
import cors from "cors";
import doctorRouter from './routers/doctorRouter.js';

import userRouter from './routers/userRouter.js';



const app= express()



/* ---------------- MIDDLEWARES ---------------- */

const allowedOrigin=["http://localhost:5173"];

app.use(cors({
    origin:allowedOrigin,
    credentials:true
}))

app.use(cookieParser()) 
app.use(express.json())



/* ---------------- ROUTES ---------------- */

app.get('/',(req,res)=>{
    res.send("Hello,Welcome")
})

app.use('/api/dr',doctorRouter)
app.use('/api/user',userRouter)




export default app;