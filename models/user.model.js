const mongoose = require("mongoose")
const validator = require("validator")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")

const userSchema = mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true,
        maxLength:[20,"Maximum length is 20"],
    },
    userName:{
        type:String,
        required:true,
        trim:true,
        maxLength:[15,"Maximum length is 15"],
    },
    email:{
        type:String,
        required:true,
        trim:true,
        validator(value){
            if(!validator.isEmail(value)){
                throw new "Email is not valid !"
            }
        }
    },
    image:{
        type:String,
        required:true,
        validator(isUrl){
            if(!validator.isUrl(isUrl)){
                throw new "Link is not valid !"
            }
        }
    },
    age:{
        type:Number,
        required:true,

    },
    gender:{
        type:String,
        required:true,
        enum:["male", "female", "others"]
    },
    bio:{
        type:String,
        maxLength:[100,"Maximum length 100 is allowed !"],
        required:true,

    },
    password:{
        type:String,
        required:true
    }
}, { Timestamp: true })




userSchema.methods.getJWT = async function() {
    const user = this
    const token =  await jwt.sign({_id:user._id}, "surajit", {
        expiresIn: "7d"
    })
    return token
    
}

userSchema.methods.validatePassword = async function(passwordInput){
    const isPasswordValid = await bcrypt.compare(passwordInput, this.password)
    return isPasswordValid
}




module.exports = mongoose.model("User", userSchema)