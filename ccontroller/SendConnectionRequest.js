const User = require("../models/user.model")
const ConnectionReq = require("../models/connectionRequest.model")

exports.SendConnectionRequest = async(req, res) =>{
    try{
        const user = req.user
        
        const fromUserId = user._id
        const toUserId = req.params.id 
        const status = req.params.status 
        
        const allowed_status = ["ignored", "interested"]
        if(!allowed_status.includes(status)){
            return res.status(400).json({
                message:"Bad request , status not allowed !"
            })
        }

        const toUser = await User.findById({_id: toUserId})
        if(!toUser){
            return res.status(404).json({
                message:"User not found !"
            })
        }
        
        if(fromUserId.toString() === toUserId.toString()){
            return res.status(400).json({
                message: "You cant send request to yourself !"
            })
        }
        
        if(status === "ignored"){
            const doubleIgnore = await ConnectionReq.findOne(
                {fromUserId, toUserId, status:"ignored"}
            
            )
            if(doubleIgnore) return res.status(400).send("User is already ignored !")

        }


        const existingConnectionRequest = await ConnectionReq.findOne({
            $or: [
                {fromUserId, toUserId},
                {fromUserId: toUserId, toUserId: fromUserId}
            ],
            status: {$in: ["accepted", "interested", "ignored"]}
        })

        if(existingConnectionRequest){
            return res.status(400).json({
                message: `${status} is done already !`
            })
        }
        

        const connection_request = new ConnectionReq({
            fromUserId,
            toUserId,
            status
        })
        
        const connection = await connection_request.save()
        return res.status(200).json({
            message: "Mission success !",
            connection
        })

    }catch(error){
        return res.status(500).json({
            message:error.message
        })
    }
}
