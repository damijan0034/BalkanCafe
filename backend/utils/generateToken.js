import jwt from "jsonwebtoken"
import dotenv from "dotenv"

dotenv.config()


const generateToken=async(userId,res)=>{
    try {
        const token=jwt.sign({userId},process.env.JWT_SECRET,{expiresIn:'10d'})

        res.cookie("jwt",token,{
            maxAge:10 * 24 * 60 * 60 *1000,
            httpOnly:true,
            secure:process.env.NODE_ENV !== "development",
            sameSite:'strict'
        })

    } catch (error) {
        console.log(error)
    }
}

export default generateToken