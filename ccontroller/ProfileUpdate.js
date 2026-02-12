const User = require("../models/user.model")
exports.ProfileUpdate = async(req, res)=>{
    const user = req.user
    const {name, userName, email, image, age, gender, bio} = req.body

    if(!name || !userName || !email || !image || !age || !gender || !bio){
        return res.status(400).json({
            message:"All fields are required !"
        })
    }
    if(name.length > 20) return res.status(400).send("Characters must be less than 20 !")
    if(age < 18){
            return res.status(400).json({
                message:"Age is not allowed !"
            })
        }

    if(gender !== "male" && gender !== "female" && gender !== "others"){
        return res.status(400).send("Gender is not allowed !")
    }

    const updateProfile = await User.findByIdAndUpdate(
        user._id,
        req.body,
        {new: true}

    )

    res.status(200).json({
        message:"Data updated successfully !",
        updateProfile
    })

}


// {
//   _id: new ObjectId('6988a2f429a05f9f5deee823'),
//   name: 'Suraj Dat',
//   userName: 'surajit01',
//   email: 'surajit@gmail.com',
//   image: 'https://i.pinimg.com/1200x/4f/5a/78/4f5a78f992ba2f4d96adf20e943bb94a.jpg',
//   age: 25,
//   gender: 'male',
//   bio: 'Full stack developer learning Node.js and MongoDB',
//   __v: 0
// }