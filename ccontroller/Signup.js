
const User = require("../models/user.model")
const bcrypt = require("bcrypt")
//signup user

exports.signup = async(req, res) =>{
    try{
        const {name, userName, email, image, age, gender, bio, password} = req.body
        if(!name || !userName || !email || !image || !age|| !gender || !bio || !password){
            return res.status(400).json({
                message:"All fields are require !"
            })
        }

        if(name.length > 20){
            return res.status(400).json({
                message:"Length of the name must be less or equal to 20 !"
            })
        }
        
        if(age < 18){
            return res.status(400).json({
                message:"Age is not allowed !"
            })
        }

        if(gender !== "male" && gender !== "female" && gender !== "others"){
            return res.status(400).send("Gender is not allowed !")
        }

        const existingUser = await User.findOne({email})
        if(existingUser){
            return res.status(409).json({
                message:"Email is already exist !"
            })
        }

        const hashPassword = await bcrypt.hash(password, 10)

        // now creating an user 
        const user = await User.create({
            ...req.body,
            password:hashPassword
        })
        return res.status(201).json({
            message:"User created successfully !",
            user
        })
       

    }catch(error){
        return res.status(500).send(error.message)

    }
}