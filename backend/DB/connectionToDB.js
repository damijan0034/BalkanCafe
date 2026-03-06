import mongoose from "mongoose" 
 
 const connectToDB=async()=>{
    try {
        mongoose.connect(process.env.MONGODB_URI)
        console.log("MONGO DB cussesfully conected");
        
    } catch (error) {
        console.log(error);
        
    }
}

export default connectToDB