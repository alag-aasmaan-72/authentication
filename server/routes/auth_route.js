import express from 'express'
import { register, login, logout } from '../controller/auth_controller.js'
import userAuth from '../middleware/user_auth.js'
import { verify_email } from '../controller/auth_controller.js'
import { send_verify_otp } from '../controller/auth_controller.js'
import { is_authenticated } from '../controller/auth_controller.js'
import { send_reset_otp } from '../controller/auth_controller.js'
import { reset_password } from '../controller/auth_controller.js'



const auth_router = express.Router()

auth_router.post("/register", register)
auth_router.post("/login", login)
auth_router.post("/logout", logout)
auth_router.post("/send-verify-otp", userAuth , send_verify_otp )    
auth_router.post("/verify-account",userAuth, verify_email)    
auth_router.get("/is-auth",userAuth, is_authenticated)          
auth_router.post("/send-reset-otp" , send_reset_otp)          
auth_router.post("/reset-password", reset_password)          


export default auth_router