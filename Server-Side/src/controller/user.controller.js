let userModel=require("../models/user.model")
let jwt=require("jsonwebtoken")
let cookie=require("cookie-parser")
let bcrypt=require("bcryptjs");

async function loginController(req,res){
    const {username,password}=req.body

    const user=await userModel.findOne({
        username
    })

    if(!user){
        return res.status(400).json({
            message:"Username Not Found"
        })
    }

    let isPassword= await bcrypt.compare(password,user.password)

    if(!isPassword){
        return res.status(400).json({
            message:"Password Incorrect"
        })
    }

    const token=jwt.sign({id:user._id},process.env.JWT_SECRET_KEY)
    console.log(token)
    res.cookie("token",token)

    res.status(200).json({
        message:"Login Successfully"
    })
}

async function registerController(req,res) {

    const {username,password}=req.body

    const ifUserExist=await userModel.findOne({
        username
    })

    if(ifUserExist){
       return res.status(400).json({
            message:"User name Already Exists",
        })
    }

    const user= await userModel.create({
        username,
        password: await bcrypt.hash(password,10)
    })

    const token=jwt.sign({id:user._id},process.env.JWT_SECRET_KEY)
    console.log(token)
    res.cookie("token",token)

    res.status(200).json({
        message:"Account Created Successfully",
        user
    })

}

module.exports={
    registerController,
    loginController
}