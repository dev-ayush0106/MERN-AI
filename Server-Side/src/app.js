const express=require("express");
const app=express()
const userrouter=require("./routes/user.routes")
const postRouter=require("./routes/post.routes")
const cookieParser=require("cookie-parser")

app.use(cookieParser())
app.use(express.json())
app.use("/user",userrouter)
app.use("/",postRouter)


module.exports=app;