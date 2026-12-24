import express from "express";
import http from "http";
import dotenv from "dotenv";
import userRouter from "./routes/authRoutes.js";
import equipmentRouter from "./routes/equipmentRoutes.js";

dotenv.config();
import connectDB from "./config/db.js";
import { initializeSocket } from "./sockets/socket.js";

const app = express();
const port = process.env.PORT || 4000
const server = http.createServer(app)

app.use(express.json())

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
