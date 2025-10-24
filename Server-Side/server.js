require("dotenv").config()
const app=require("./src/app");
const connectDatabase=require("./src/db/db")

connectDatabase()
app.listen(3000,()=>{
    console.log("Listening to Port 3000")
})
