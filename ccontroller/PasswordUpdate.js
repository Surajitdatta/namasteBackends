const User = require("../models/user.model")
const bcrypt = require("bcrypt")
exports.UpdatePassword = async(req, res)=>{
    try{
        const {password} = req.body
        if(!password) return res.status(400).send("Password must be there !")

        const user = req.user._id
        const hashPassword = await bcrypt.hash(password, 10)

        const newPassword = await User.findByIdAndUpdate(
            user,
            {password:hashPassword},
            {new:true}

        )
        return res.status(200).json({
            message:"Password updated !"
        })
        
        

    }catch(error){
        console.log(error.message)

    }
}