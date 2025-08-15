// controllers/productos.controller.js 
import Producto from "../models/producto.model.js";


const crearProducto = async (req, res) => {
    const { nombre, categoria, cantidad, precio } = req.body;
    const producto = new Producto({ nombre, categoria, cantidad, precio });
    try {
        await producto.save();
        res.status(201).json({ msg: "Producto creado exitosamente", producto });
    } catch (error) {
        console.error("Error al crear producto:", error);
        res.status(500).json({ msg: "Error al crear producto", error });
    }
};

const listarProductos = async (req, res) => {
    try {
        const productos = await Producto.find();
        res.json({ productos });
    } catch (error) {
        console.error("Error al listar productos:", error);
        res.status(500).json({ msg: "Error al listar productos", error });
    }
};

const obtenerProducto = async (req, res) => {
    console.log("Producto recibido:", req.productoBd); 
    res.json(req.productoBd);
};

const modificarProducto = async (req, res) => {
    const producto = req.productoBd;
    const { nombre, cantidad, precio, categoria } = req.body;

    // Solo actualiza si vienen esos campos en el body
    if (nombre) producto.nombre = nombre;
    if (cantidad) producto.cantidad = cantidad;
    if (precio) producto.precio = precio;
    if (categoria) producto.categoria = categoria;

    try {
        await producto.save();
        res.json({
            msg: "Producto actualizado exitosamente",
            producto
        });
    } catch (error) {
        console.error("Error al modificar producto:", error);
        res.status(500).json({
            msg: "Error al modificar producto",
            error
        });
    }
};


const eliminarProducto = async (req, res) => {
    const producto = req.productoBd;

    try {
        await producto.deleteOne();
        res.json({ msg: "Producto eliminado exitosamente", producto });
    } catch (error) {
        console.error("Error al eliminar producto:", error);
        res.status(500).json({ msg: "Error al eliminar producto", error });
    }
};

const registrarProducto = async (req, res) => {
  try {
    const vendedor = req.usuario._id; // ← Usuario logueado
    const { nombre, categoria, cantidad, precio, descripcion } = req.body;

    const nuevoProducto = new Producto({
      nombre,
      categoria,
      cantidad,
      precio,
      descripcion,
      vendedor // ← Lo agregamos aquí
    });

    await nuevoProducto.save();

    res.status(201).json({
      msg: "Producto registrado exitosamente",
      producto: nuevoProducto
    });
  } catch (error) {
    console.error("Error al registrar producto:", error);
    res.status(400).json({
      msg: "Error al registrar producto",
      error
    });
  }
};

export {
    crearProducto,
    listarProductos,
    obtenerProducto,
    modificarProducto,
    eliminarProducto,
    registrarProducto
};
