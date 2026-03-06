import Topic from "../models/topic.model.js"

export const createTopic=async(req,res)=>{
    try {
        const{title,desc}=req.body

        const topic=await Topic.create({title,desc})

        res.status(201).json(topic)
    } catch (error) {
        res.status(500).json(error)
    }
}

export const getTopics=async(req,res)=>{
    try {
        const topics=await Topic.find()
        res.status(200).json(topics)
    } catch (error) {
        res.status(400).json(error)
    }
}