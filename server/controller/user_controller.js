import users from "../models/usermodel.js";  

export const get_user_data = async(req  , res) =>{
    try {

        const {id} = req.body 

        const user = await users.findById(id) 

        if(!user) { 
             return res.json({success: false , message : "user not found"})
        }

        res.json({'success':true ,   userdata : {
            name : user.name , 
            email : user.email , 
            isverified : user.isaccountverified                               

        }})
        
    } catch (error) {

         return res.json({sucess: false , message : error.message})
        
    }
}