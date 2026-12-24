import express from "express";
import dotenv from "dotenv";

dotenv.config();
import connectDB from "./config/db.js";

const app = express();
const port = process.env.PORT || 4000;

app.use(express.json())


const startServer = async() => {
    await connectDB()

    app.listen(port, ()=> {
        console.log(  `Server running on port ${port}`);
    })
    
}

startServer()
