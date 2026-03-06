import express from "express"
import { login,register,logout } from "../controllers/auth.controller.js"
import protectRoute from "../middlewares/checkUser.js"

const router=express.Router()

router.post("/login",login)
router.post("/register",register)
router.post("/logout", protectRoute, logout)

export default router