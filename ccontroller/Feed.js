const connectionRequest = require("../models/connectionRequest.model")
const User = require("../models/user.model")
exports.Feed = async(req, res) =>{
    try{
        const loggedInUser = req.user._id 
        const page = parseInt(req.query.page) || 1
        const limit = parseInt(req.query.limit) || 2
        const skip = (page - 1)*limit 


        //in feed My profile will not be in my feed
        const findUserId = await connectionRequest.find({
            $or: [
                {fromUserId: loggedInUser},
                {toUserId: loggedInUser}
            ]
        })



    }catch(error){

    }
}