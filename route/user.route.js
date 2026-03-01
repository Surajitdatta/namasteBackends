const express = require("express")
const router = express.Router()
const signupController = require("../ccontroller/Signup")
const loginController = require("../ccontroller/Login")
const profileController = require("../ccontroller/Profile")
const passwordUpdateController = require("../ccontroller/PasswordUpdate")
const profileUpdateController = require("../ccontroller/ProfileUpdate")
const SendConnectionRequest = require("../ccontroller/SendConnectionRequest")
const ResultConnectionRequest = require("../ccontroller/AcceptConnectionRequest")
const ReceivedConnectionRequest = require("../ccontroller/receivedConnection")
const PaymentController = require("../ccontroller/PaymentRoute")

const {userAuth} = require("../middleware/auth")
const { Feed } = require("../ccontroller/Feed")
// # route
//   1.  /api/signup
//   2.  /api/login
//   3.  /api/logout
//   4.  /api/view/:ownProfileId
//   5.  /api/sendRequest/:status/:toId
//   6.  /api/singleUser/:id
//   7.  /api/update/:id
//   8.  /api/send/request/:status/:toUserId
//   9.  /api/received/request
//   10. /api/connections

router.post("/signup", signupController.signup)
router.post("/login", loginController.login)
router.get("/profile", userAuth, profileController.Profile)
router.patch("/profile/update/password", userAuth, passwordUpdateController.UpdatePassword)
router.put("/profile/update", userAuth, profileUpdateController.ProfileUpdate)
router.post("/profile/send/request/:status/:id", userAuth, SendConnectionRequest.SendConnectionRequest)
router.post("/profile/reaction/:status/:id", userAuth, ResultConnectionRequest.ResultRequest)
router.get("/profile/received/connection", userAuth, ReceivedConnectionRequest.ReceivedConnection)
router.get("/profile/user/feed", userAuth, Feed)
router.post("/payment/create", userAuth, PaymentController.PaymentController)

module.exports = router