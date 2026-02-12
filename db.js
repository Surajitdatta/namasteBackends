const mongoose = require("mongoose")


const mongodb_connection = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log("Mongodb connection is successfully done !")

    }catch(error){
        console.log(error)

    }

}
module.exports = mongodb_connection