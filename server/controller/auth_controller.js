
import bcrypt from 'bcrypt' 
import jwt from 'jsonwebtoken'


import users from "../models/usermodel.js"
import transporter from '../CONFIG/nodemailer.js'

import { EMAIL_VERIFY_TEMPLATE,PASSWORD_RESET_TEMPLATE } from '../CONFIG/template.js'



export const register = async (req , res)=>{

    const {name , email , password} = req.body 

    if(!name || !email || !password) { 
        return res.json({success:false , message: "missing details"})
    }

    try {

        const existing_user = await users.findOne({email : email})

        if(existing_user) {
            return res.json({success:false , message: "email already registered"}) 
        }

        const hashed_password = bcrypt.hashSync(password, 10);


        const user = new users({name , email , password:hashed_password})   

        await user.save()   


        const token = jwt.sign({id:user._id} , process.env.JWT_SECRET ,{expiresIn :'7d'} ) 


        res.cookie('token' , token , {
            httpOnly : true , 
            secure : true , 
            sameSite: 'none'  , 
            maxAge : 7*24*60*60*1000 
        }) 

         console.log("EMAIL CONTROLLER CALLED1");
        const mailoptions = {
            from: "arxmnk2143@gmail.com", 
            to:email , 
            subject: 'welcome to great stack' , 
            text:`welcome to vybe website.Your account has been created with email id : ${email}` 
        }

        console.log("EMAIL CONTROLLER CALLED2");

        const info = await transporter.sendMail(mailoptions) 

        console.log("EMAIL CONTROLLER CALLED3");




         return res.json({success:true , message:"registration succesfull"} ) 

        




        
    } catch (error) {

        res.json({success:false , message : error.message})
        
    }
}



export const login = async(req , res) =>{

      const {email , password} = req.body 

      if(!email || !password) { 
         return res.json({success:false , message: "email and password are required"}) 
         
         
       
      }

      try {

        const user = await users.findOne({email : email})  
        if(!user){
             return res.json({success:false , message: "invalid email id"}) 

        }

        const is_match = bcrypt.compareSync(password , user.password)   

        if(is_match == false){
            return res.json({success:false , message: "invalid password"}) 
        }

        const token = jwt.sign({id:user._id} , process.env.JWT_SECRET , {expiresIn :'7d'} ) 


        res.cookie('token' , token , {
            httpOnly : true , 
            secure : true , 
            sameSite:'none'  , 
            maxAge : 7*24*60*60*1000 
        }) 

         return res.json({success:true}) 


        
      } catch (error) {

          res.json({success:false , message : error.message})
        
      }

}



export const logout = async (req , res) =>{

    try {

        res.clearCookie('token' , {
             httpOnly : true , 
            secure : true , 
            sameSite:'none'  , 
        })

        return  res.json({success:true , message :"Logged out"})
        
    } catch (error) {
             res.json({success:false , message : error.message})
    }


}





export const send_verify_otp = async (req , res) => {
    try {
        const {id} = req.body 

        const user = await users.findById(id)  


        if(user.isaccountverified == true){
            return  res.json({success:false , message : "Already verified"})
        }

       const otp = String(Math.floor(100000+  Math.random() * 900000))  

       user.verifyotp = otp 

       user.verifyotpexpireat = Date.now()+ 24*60*60*1000

       await user.save()

         const mailoptions = {
            from: "arxmnk2143@gmail.com" , 
            to: user.email , 
            subject: 'welcome to great stack' , 
            html:EMAIL_VERIFY_TEMPLATE.replace("{{otp}}", otp).replace("{{email}}",user.email)
        }

        await transporter.sendMail(mailoptions) 

         res.json({success:true , message : "otp sent on email"})





        
    } catch (error) {
         res.json({success:false , message : error.message})
    }
}


export const verify_email = async(req , res) =>{

    const {id , otp } = req.body 
    if(!id || !otp) { 
        return  res.json({success:false , message : "missing details"})
    }

    try {
        const user = await users.findById(id)
        if(!user){
              return res.json({success:false , message : "user not found"})
        }

        if(user.verifyotp === '' || user.verifyotp !== otp ){
              return res.json({success:false , message : "invalid otp"})
        }

        if(user.verifyotpexpireat < Date.now()){
             return res.json({success:false , message : "otp expired"})
        }
        user.isaccountverified = true 
        user.verifyotp='' 
        user.verifyotpexpireat=0 
        user.save()

          res.json({success:true , message :"email verified successfully"})  

        
    } catch (error) {
         res.json({success:false , message : error.message})
    }



}


export const is_authenticated = async(req , res) =>{


    try {

        return res.json({success:true })



        
    } catch (error) {

        res.json({success:false , message : error.message})
        
    }




}


// send password reset otp 

export const send_reset_otp = async(req , res) =>{

    const {email} = req.body   

    if(!email){ 
        return res.json({success:false , message : "email is required"})
    }

    try {
        const user = await users.findOne({email}) 
        if(!user){
            return res.json({success:false , message : "user does not exist"})
        }


       const otp = String(Math.floor(100000+  Math.random() * 900000))  

       user.reset_otp = otp 

       user.reset_otp_expires_at= Date.now()+ 15*60*1000 

       await user.save()   


        const mailoptions = {
            from: "arxmnk2143@gmail.com" , 
            to: user.email , 
            subject: 'welcome to great stack' , 
            html:PASSWORD_RESET_TEMPLATE.replace("{{otp}}", otp).replace("{{email}}",user.email)
          
        }

        await transporter.sendMail(mailoptions) 

         res.json({success:true , message : "otp sent on email"})

        
    } catch (error) {
        return res.json({success:false , message : error.message})
    }


}



export const reset_password = async(req , res) =>{
    const {email , otp , new_password} = req.body 
    if(!email || !otp || !new_password){
        return res.json({success:false , message : "email , otp and password is required"})
    }
    try {
        const user = await users.findOne({email}) 
        if(!user){
            return res.json({success:false , message : "email is incorrect"})
        }

        if(user.reset_otp != otp || user.reset_otp === '' ){
            return res.json({success:false , message : "incorrect otp"})
        }

        if(user.reset_otp_expires_at < Date.now()){
            return res.json({success:false , message : "otp expired"}) 
        }

        const hased_pass = bcrypt.hashSync(new_password, 10)

        user.password =  hased_pass 

        user.reset_otp ='' 
        user.reset_otp_expires_at = 0 

        user.save() 
        res.json({success:true , message : "new password set succesfully"})
        
    } catch (error) {

        res.json({success:false , message : error.message})
        
    }
}
