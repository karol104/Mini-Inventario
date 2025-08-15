// models/cliente.model.js
import mongoose from "mongoose";

const ClienteSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true
    },
    direccion: {
        type: String,
        required: true
    },
    telefono: {
        type: String,
        required: true
    },
    correo: {
        type: String,
        required: true,
        unique: true
    },
    estado: {
        type: Boolean,
        default: true
    }
});

export default mongoose.model("Cliente", ClienteSchema);
