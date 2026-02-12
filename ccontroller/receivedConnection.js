const Connection = require("../models/connectionRequest.model")


exports.ReceivedConnection = async(req, res) =>{
    try{
        const loggedInUser = req.user._id 
        
        const received = await Connection.findOne({
            toUserId: loggedInUser,
            status: "interested"
        }).populate("fromUserId", "name gender")

        if(!received) return res.status(404).send("No request found !")
        res.status(200).send(received)


    }catch(error){

    }
}