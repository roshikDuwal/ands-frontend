const express = require('express')
const router = new express.Router();
const nodemailer= require("nodemailer");



router.post("/register",(req,res)=>{
    const {firstName,lastName,email,phone,subject,message}=req.body;

    try{
        const transporter = nodemailer.createTransport({
            service:"gmail",
            auth:{
                user:process.env.EMAIL,
                pass:process.env.PASSWORD
            }
        });

        const mailOptions={
            from: email,
            to:process.env.EMAIL,
            html:`<h2> Name:${firstName} ${lastName} <br> Email:${email}  <br>  Contact:${phone} <br> Subject:${subject} <br> Message:${message}</h2>`
        }

        transporter.sendMail(mailOptions,(error,info)=>{
            if(error){
                console.log("error",error);
            }else{
                console.log("Email sent"+ info.response);
                res.status(201).json({status:201,info})
            }
        })
    }catch(error){
        res.status(201).json({status:401,error})
    }

})


module.exports = router;