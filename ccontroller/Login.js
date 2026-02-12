const User = require("../models/user.model")



exports.login = async(req, res) =>{
    try{
        const {email, password} = req.body
        if(!email || !password){
            return res.status(400).json({
                message:"All fields are require !"
            })
        }
        const existingUser = await User.findOne({email})
        if(!existingUser){
            return res.status(404).json({
                message:"You are not signup user !"
            })
        }
        const passwordValidation = await existingUser.validatePassword(password)
        if(!passwordValidation){
            return res.status(401).json({
                message:"Password is invalid !"
            })
        }
        // const {_id, name} = existingUser
        const jwtToken = await existingUser.getJWT()
        return res.cookie("token", jwtToken).status(200).json({
            message:`Congratulation ${existingUser.name} you are welcome `,
        })
        
       

    }catch(error){
        res.status(500).json({
            message:"The eroor is " + error.message
        })
    }
}