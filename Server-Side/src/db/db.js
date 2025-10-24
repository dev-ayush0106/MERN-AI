const mongoose=require("mongoose");

function connectDatabase(){
    mongoose.connect(process.env.MONGODB_URL)
    .then(()=>{
        console.log("Connect To DB")
    })
    .catch(()=>{
        console.log("Not Connected")
    })
}
module.exports=connectDatabase