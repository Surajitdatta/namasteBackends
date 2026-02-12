const jwt = require("jsonwebtoken")
const User = require("../models/user.model")

const userAuth = async(req, res, next) =>{
    try{
        const {token} = req.cookies
        if(!token){
            res.status(401).json({
                message:"Unauthorised !"
            })
        }
        const decoded = jwt.verify(token, "surajit")
        const user = await User.findById(decoded._id).select("-password")
        if(!user){
            res.status(404).json({
                message:"User not find !"
            })
        }
        console.log(user)
        
        req.user = user
        next()
    }catch(error){
        res.status(401).json({
            message:error.message
        })

    }
}

module.exports = {userAuth}