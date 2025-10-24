const express=require("express")
const router=express.Router()
const {loginController,registerController}=require("../controller/user.controller")
const cookieParser=require("cookie-parser")

router.use(cookieParser())

router.post("/register",registerController)

router.post("/signin",loginController)

module.exports=router;