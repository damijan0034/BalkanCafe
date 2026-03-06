import User from "../models/user.model.js"
import bcrypt from "bcryptjs"
import generateToken from "../utils/generateToken.js"

export const login=async(req,res)=>{
   try {
      const{username,password}=req.body
      const user=await User.findOne({username})

      const correctPassword= bcrypt.compare(password,user.password)
      if(!correctPassword){
          res.status(404).json("Wrong credentials")
      }

      if(user){
         generateToken(user._id,res)

         res.status(200).json({
         id:user._id,
         username:user.username,
         createdAt:user.createdAt
      })

      }else{
         res.status(404).json(error)
      }
      
      

   } catch (error) {
      res.status(404).json(error)
   }
    
}

export const register=async(req,res)=>{
   try {
     
      const {password,username}=await req.body

       const salt=await bcrypt.genSalt(10)
      const hashedPassword=await bcrypt.hash(password,salt)
     
    const user=  await User.create({
         username,
         password:hashedPassword
      })

      if(user){
         generateToken(user._id,res)


      res.status(201).json(user)
      }else{
         res.status(400).json("Invalid user")
      }

   } catch (error) {
      res.status(500).json(error)
   }
}

export const logout = (req, res) => {
	try {
		res.cookie("jwt", "", { maxAge: 0 });
		res.status(200).json({ message: "Logged out successfully" });
	} catch (error) {
		console.log("Error in logout controller", error.message);
		res.status(500).json({ error: "Internal Server Error" });
	}
};