import express from "express"
import authRouter from "./routes/auth.route.js"
import topicRouter from "./routes/topic.route.js"
import userRouter from "./routes/user.route.js"

import dotenv from "dotenv"
import connectToDB from "./DB/connectionToDB.js"
import cookieParser from "cookie-parser"

dotenv.config()

const app=express()

app.use(express.json())
app.use(cookieParser())

const PORT=process.env.PORT

app.use("/api/auth",authRouter)
app.use("/api/topics/",topicRouter)
app.use("/api/users",userRouter)

app.listen(PORT,()=>{
    connectToDB()
    console.log(`Server started on port ${PORT}`);
    
})