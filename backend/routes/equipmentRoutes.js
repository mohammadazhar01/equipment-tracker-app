import express from "express";
import protect from "../middleware/authmiddleware.js";

import {getEquipment, addEquipment, updateEquipment, deleteEquipment} from "../controllers/equipmentController.js"

const equipmentRouter = express.Router()

equipmentRouter.use(protect)

equipmentRouter.get("/", getEquipment)
equipmentRouter.post("/", addEquipment)
equipmentRouter.put("/:id", updateEquipment)
equipmentRouter.delete("/:id", deleteEquipment)

export default equipmentRouter