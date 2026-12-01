import nodemailer from 'nodemailer'  

const transporter = nodemailer.createTransport({

    host : 'smtp-relay.brevo.com' , 
    port : 2525 , 
    auth:{
        user:  "c24d90001@smtp-brevo.com", 
        pass:  "xsmtpsib-9bf2d976f92ee2d4811e7349de8d9973790885bbd6f42192477c527c296689b5-rq3pQySibrsG1iwD", 
        
    }






})

export default transporter ; 
