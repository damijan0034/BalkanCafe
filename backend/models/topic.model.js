import mongoose from "mongoose"

const topicSchema=mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    desc:{
        type:String,
        required:true
    }
})

const Topic=mongoose.model("Topic",topicSchema)
export default Topic