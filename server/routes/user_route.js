import express from "express" 
import userAuth from "../middleware/user_auth.js"
import { get_user_data } from "../controller/user_controller.js"
const user_router = express.Router() 




user_router.get("/data" , userAuth  , get_user_data)  


export default user_router