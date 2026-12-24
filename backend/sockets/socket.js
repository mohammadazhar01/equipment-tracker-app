import { Server } from "socket.io";

let io;
 console.log("hittt")
export const initializeSocket = (server) => {
    io = new Server(server, {
        cors: {
            origin: process.env.CLIENT_URL,
            methods: ["GET", "POST", "PUT", "DELETE"]
        }
    });

    io.on("connection", (socket) => {
        
        console.log("Client connected:", socket.id)

        socket.on("disconnect", () => {
            console.log("Client disconnected:", socket.id)
        })
    })

    return io
}

export const getIO = () => {
    if (!io) {
        throw new Error("Socket.IO not initialized")
    }

    return io
}