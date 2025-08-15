// controllers/ventas.controller.js 
import Venta from "../models/venta.model.js"; 

   const registrarVenta = async (req, res) => {
     console.log('DEBUG: req.body recibido en registrarVenta:', req.body); 
     try {
       const { productos, total } = req.body; // Eliminar 'cliente' ya que no es necesario

       // Asegúrate que `validarJWT` esté antes en las rutas para que esto funcione
       const comprador = req.usuario._id; // <- ID del usuario logueado, viene del JWT

       const nuevaVenta = new Venta({
         comprador, // Cambiar 'cliente' a 'comprador'
         productos,
         total
       });

       await nuevaVenta.save(); 

       res.status(201).json({ 
         msg: "Venta registrada exitosamente", 
         venta: nuevaVenta 
       });
     } catch (error) {
       console.error("Error al registrar venta:", error);
       res.status(400).json({
         msg: "Error al registrar venta",
         error: error 
       });
     }
   };

// Resto del código permanece igual
const listarVentas = async (req, res) => {
    try {
        const ventas = await Venta.find();
        res.json({ ventas });
    } catch (error) {
        console.error("Error al listar ventas:", error);
        res.status(500).json({ msg: "Error al listar ventas", error });
    }
};

const obtenerVenta = async (req, res) => {
    res.json(req.ventaBd);
};

const ventasPorCliente = async (req, res) => {
    const { idCliente } = req.params;
    try {
        const ventas = await Venta.find({ comprador: idCliente }); // Cambiar 'cliente' a 'comprador'
        res.json({ ventas });
    } catch (error) {
        console.error("Error al obtener ventas por cliente:", error);
        res.status(500).json({ msg: "Error al obtener ventas por cliente", error });
    }
};

const ventasPorProducto = async (req, res) => {
    try {
        const ventas = await Venta.find(); 
        res.json({ msg: "Reporte de ventas por producto", ventas });
    } catch (error) {
        console.error("Error al generar reporte de ventas por producto:", error);
        res.status(500).json({ msg: "Error al generar reporte de ventas por producto", error });
    }
};

export {
    registrarVenta,
    listarVentas,
    obtenerVenta,
    ventasPorCliente,
    ventasPorProducto
};
