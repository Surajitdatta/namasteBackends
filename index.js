const express = require("express")
const userRouter = require("./route/user.route")
const app = express()
const mongodb_connection = require("./db")
const cookieParser = require("cookie-parser")
require("dotenv").config()

//middlewares
app.use(express.json())
app.use(cookieParser())
app.use("/api", userRouter)


const port = process.env.PORT || 3000
mongodb_connection().then(()=>{
  app.listen(port, ()=>{
    console.log("The server is running on " + port)
  })
})