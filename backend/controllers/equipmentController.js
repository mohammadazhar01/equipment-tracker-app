import Equipment from "../models/Euipment.js";
import { getIO } from "../sockets/socket.js";


// GET - /api/equipment/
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

// POST - /api/equipment/
export const addEquipment = async (req, res) => {
    try {
        const { name, type, status } = req.body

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

// PUT- /api/equipment/:id
export const updateEquipment = async (req, res) => {
    try {
        const id = req.params.id
        const { name, type, status } = req.body

        const equipment = await Equipment.findByIdAndUpdate(
            id,
            {name, type, status},
            { new: true, runValidators: true }
        )

        if (!equipment) {
            return res.status(404).json({
                message: "Equipment not found"
            })
        }

        getIO().emit("equipment:updated", equipment)

        res.status(200).json(equipment)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

// DELETE - /api/equipment/:id
export const deleteEquipment = async (req, res) => {
    try {
        const equipment = await Equipment.findByIdAndDelete(
            req.params.id
        );

        if (!equipment) {
            return res.status(404).json({
                message: "Equipment not found"
            })
        }

        getIO().emit("equipment:deleted", {
            id: equipment._id
        })

        res.status(200).json({
            message: "Equipment deleted successfully"
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}