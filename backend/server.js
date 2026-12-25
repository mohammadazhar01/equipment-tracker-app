import express from "express";
import http from "http";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import userRouter from "./routes/authRoutes.js";
import equipmentRouter from "./routes/equipmentRoutes.js";
import connectDB from "./config/db.js";
import { initializeSocket } from "./sockets/socket.js";

dotenv.config()

console.log("Allowed Origin:", process.env.FRONTEND_URL);

const app = express()

const port = process.env.PORT || 4000
const server = http.createServer(app)

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}))

app.use(express.json())
app.use(cookieParser())


app.use("/api/user", userRouter)
app.use("/api/equipment", equipmentRouter)
app.get("/", (req, res) => {
    res.send("API Working")
})

const startServer = async() => {
    await connectDB()

    initializeSocket(server)

    server.listen(port, ()=> {
        console.log(  `Server running on port ${port}`);
    })
    
}

startServer()
