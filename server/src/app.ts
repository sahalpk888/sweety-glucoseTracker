import cookieParser from 'cookie-parser';
import express from 'express';
import cors from "cors";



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


export default app;