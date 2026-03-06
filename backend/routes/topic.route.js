import express from "express"
import { createTopic, getTopics } from "../controllers/topic.controller.js"
import protectRoute from "../middlewares/checkUser.js"

const router=express.Router()

router.post("/",protectRoute,createTopic)
router.get("/",getTopics)

export default router