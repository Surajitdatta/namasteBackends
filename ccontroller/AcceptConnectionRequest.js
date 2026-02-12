const User = require("../models/user.model")
const ConnectionReq = require("../models/connectionRequest.model")

exports.ResultRequest = async(req, res) =>{
    try{
        const loggedInUser = req.user._id
        const {status, id} = req.params 
        const allowed_status = ["accepted", "rejected"]
        if(!allowed_status.includes(status)){
            return res.status(400).json({
                message:"Status not allowed !!"
            })
        }

        const findConnectionRequest = await ConnectionReq.findOne({
            _id:id,
            toUserId:loggedInUser,
            status:"interested"
        })

        if(!findConnectionRequest){
            return res.status(404).json({
                message:"Connection not found !"
            })
        }

        findConnectionRequest.status = status 
        const data = await findConnectionRequest.save()
        return res.status(200).json({
            message: `Request ${status} ! `,
            data
        })

    }catch(error){
        return res.status(500).json({message:error.message})
    }
}