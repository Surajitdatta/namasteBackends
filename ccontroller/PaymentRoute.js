const razorpayInstance = require("../utils/razorpay")
const Payment = require("../models/payment.model")

exports.PaymentController = async(req, res) =>{
    try{
        const{name, email} = req.user
        const {membershipType} = req.body

        const order = await razorpayInstance.orders.create({
            "amount":1000,
            "currency":"INR",
            "receipt": "receipt#1",
            "notes": {
                firstName:name,
                email:email,
                membershipType:membershipType 
            }
        })

        //save order information in DB
        //return back the order details to frontend
        console.log(order)
        const payment = new Payment({
            userId:req.user._id,
            orderId:order.id,
            status:order.status,
            amount:order.amount,
            currency:order.currency,
            receipt:order.receipt,
            notes:order.notes
        })
        
        const savePayment = await payment.save()
        return res.status(200).json({savePayment})

    

    }catch(error){
        return res.status(500).send(error.message)

    }
}