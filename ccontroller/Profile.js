

exports.Profile = async(req, res) =>{
    try{
        const user = req.user
        console.log(user)
        return res.status(200).json({
            message:"User fetched successfully !",
            user
        })

    }catch(error){
        res.status(401).json({
            message:"Unauthorised !"
        })

    }
}