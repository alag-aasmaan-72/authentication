import express from "express" 
import cors from "cors" 
import 'dotenv/config'
import cookieParser from "cookie-parser"

import connectDB from "./CONFIG/mongodb.js"

import auth_router from "./routes/auth_route.js"

import user_router from "./routes/user_route.js"

const app = express() ; 

const port = 4000 ; 
connectDB()
const allowedOrigins = ['https://authentication-frontend-0fep.onrender.com']


app.use(express.json()) 

app.use(cookieParser()) 

app.use(cors({origin:allowedOrigins , credentials:true}))    ; 


(async ()=>{


})()


app.get("/aman" , (req , res)=>{
    res.send("aman is in love wisdth ede ")
})



app.use("/api/auth" , auth_router) 


app.use("/api/auth" , user_router)



app.listen(port , ()=>{

console.log(`server started on the port : ${port}`);

})

