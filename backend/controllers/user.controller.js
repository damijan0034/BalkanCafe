import User from "../models/user.model.js"

export const getUsers=async(req,res)=>{
    try {
        const id=req.user._id

        const users=await User.find({_id:{$ne:id}}).select("-password")

        res.status(200).json(users)
    } catch (error) {
        console.error(message.error)
        res.status(500).json(error)
    }
}