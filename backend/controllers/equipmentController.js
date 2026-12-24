import Equipment from "../models/Euipment.js";
import { getIO } from "../sockets/socket.js";

export const getEquipment = async (req, res) => {
    try {
        const equipment = await Equipment.find().sort({
            createdAt: -1
        });

        res.status(200).json(equipment)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const addEquipment = async (req, res) => {
    try {
        const { name, type, status } = req.body;

        const equipment = await Equipment.create({
            name,
            type,
            status
        });

        getIO().emit("equipment:created", equipment);

        res.status(201).json(equipment);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}