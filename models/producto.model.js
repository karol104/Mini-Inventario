// models/producto.model.js
import mongoose from "mongoose";

const ProductoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true
  },
  categoria: {
    type: String,
    required: true
  },
  cantidad: {
    type: Number,
    required: true
  },
  precio: {
    type: Number,
    required: true
  },
  descripcion: {
    type: String
  },
  estado: {
    type: Boolean,
    default: true
  },
  vendedor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Usuario",
    required: true
  }
});

export default mongoose.model("Producto", ProductoSchema);
