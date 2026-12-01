import nodemailer from 'nodemailer'  

const transporter = nodemailer.createTransport({

    host : 'smtp-relay.brevo.com' , 
    port : 587 , 
    auth:{
        user: SMTP_USER  , 
        pass:SMTP_PASSWORD  , 
        
    }






})

export default transporter ; 