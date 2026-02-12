const mongoose = require("mongoose")

const connectionRequestSchema = new mongoose.Schema(
    {
        fromUserId:{
            type: mongoose.Schema.Types.ObjectId,
            ref:"User",
            required: true

        },
        toUserId:{
            type: mongoose.Schema.Types.ObjectId,
            ref:"User",
            required: true

        },
        status:{
            type: String,
            required: true,
            enum: {
                values: ["ignored", "interested", "accepted", "rejected"],
                message: `{VALUE} is incorrected status !`
            
            }
        }

    },
    {
        timestamps: true
    }
)


const connectionRequest = new mongoose.model("Connections", connectionRequestSchema )
module.exports = connectionRequest