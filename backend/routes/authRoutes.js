import express from "express";
import { register, login, logout, getMe } from "../controllers/authController.js";
import protect from "../middleware/authmiddleware.js";


const userRouter = express.Router();

userRouter.get("/me", protect, getMe)
userRouter.post("/register", register)
userRouter.post("/login", login)
userRouter.post("/logout", logout)

export default userRouter