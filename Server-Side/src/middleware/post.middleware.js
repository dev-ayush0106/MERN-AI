const jwt = require("jsonwebtoken")
const userModel = require("../models/user.model")

async function postMiddleWare(req, res, next) {
    const token = req.cookies.token
    console.log(token)
    if (!token) {
        return res.status(401).json({
            message: "Unauthorised ! Kindly Login For this"
        })
    }


    try {
        let decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)
        let user = await userModel.findOne({
            _id: decoded.id
        })

        req.user=user

        next()
    }
    catch {
        res.status(401).json({
            message: "Invalid Token"
        })
    }
}

module.exports = postMiddleWare