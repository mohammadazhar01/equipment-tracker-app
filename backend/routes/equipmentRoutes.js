import express from "express";
import protect from "../middleware/authMiddleware.js";

import {getEquipment, addEquipment} from "../controllers/equipmentController.js"

const equipmentRouter = express.Router()

equipmentRouter.get("/", getEquipment)
equipmentRouter.post("/", addEquipment)

export default equipmentRouter