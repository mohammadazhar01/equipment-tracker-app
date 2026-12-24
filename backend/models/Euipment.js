import mongoose from "mongoose"

const equipmentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    type: {
        type: String,
        required: true,
        trim: true
    },
    status: {
        type: String,
        enum: ["Available", "In Use", "Maintenance"],
        default: "Available"
    }
}, {
    timestamps: true
})

const Equipment = mongoose.model("Equipment", equipmentSchema)

export default Equipment