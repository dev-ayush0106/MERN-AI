const express = require("express")
const postRouter = express.Router()

const postMiddleWare=require("../middleware/post.middleware")
const cookies=require("cookie-parser")

const multer=require("multer")
const userModel=require("../models/user.model")
const postModel=require("../models/post.model");
const jwt=require("jsonwebtoken")
const generateCaption=require("../services/ai.service")
const uploadFile=require("../services/storage.services")
const {v4:uuidv4}=require("uuid")

const storage=multer({
    storage:multer.memoryStorage()
})
postRouter.get("/user", (req, res) => {
    res.send("user details")
})

postRouter.post("/post",postMiddleWare,storage.single("image"),async (req,res)=>{
    let file=req.file
    console.log(req.file)

    const base64ImageFile= Buffer.from(file.buffer).toString("base64");
    const caption=await generateCaption(base64ImageFile);
    console.log(caption)

    const result=await uploadFile(file.buffer,`${uuidv4()}`)
    const post=await postModel.create({
        userid:req.user.id,
        caption:caption,
        image:result.url
    })

    res.status(200).json({
        message:"Post Created",
        post
    })
})

postRouter.delete("/delete", (req, res) => {
    res.send("Deleted Post")
})

postRouter.patch("/update", (req, res) => {
    res.send("Post Updated")
})

module.exports = postRouter