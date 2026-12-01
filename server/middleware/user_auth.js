
import jwt from "jsonwebtoken"  

const userAuth = async(req , res , next)=>{
 const {token} = req.cookies 
 if(!token){
    return res.json({'success': false , message : "login again"})
 }

try {
   const tokenDecoded =  jwt.verify(token , process.env.JWT_SECRET)
   console.log(tokenDecoded);
   

   if(tokenDecoded.id){
       req.body = req.body || {}; 
    req.body.id = tokenDecoded.id
   }
   else { 
    return res.json({'success': false , message : "not authorized login again"})
   }

   next()
    
} catch (error) {
    return res.json({'success': false , message : error.message})
}



}


export default userAuth