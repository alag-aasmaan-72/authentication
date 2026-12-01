import mongoose from "mongoose";

const user_schema = new mongoose.Schema({
    name :{type :String , required : true }, 
    email: {type : String , required:true , unique : true } , 
    password: {type : String , required:true } , 
    verifyotp : {type : String , default:''} , 
    verifyotpexpireat : {type : Number , default: 0} , 
    isaccountverified : {type : Boolean , default: false} , 
    reset_otp : {type : String , default: ''} , 
    reset_otp_expires_at : {type : Number, default:0} , 

})



const user_model = mongoose.models.user || mongoose.model('user' , user_schema)

export default user_model