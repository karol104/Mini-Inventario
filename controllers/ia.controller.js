// controllers/ia.controller.js 
import { model } from "../geminiClient.js";
import Venta from "../models/venta.model.js"; 
import Producto from "../models/producto.model.js"; 
import mongoose from "mongoose";

// Genera descripción con IA
const generarDescripcion = async (req, res) => {
    const { nombre, categoria } = req.body;

    const prompt = `Genera una única, breve, concisa y muy atractiva descripción de producto para "${nombre}" (categoría: "${categoria}"). Enfócate en los beneficios clave y la calidad, en una sola frase impactante.`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        res.json({ descripcion: text });
    } catch (error) {
        console.error("Error al generar descripción:", error);
        res.status(500).json({ msg: "Error al generar descripción con IA", error });
    }
};

// Recomienda precio con IA
const recomendarPrecio = async (req, res) => {
    const { nombre, categoria } = req.body;

    const prompt = `¿Cuál podría ser un precio competitivo en el mercado colombiano para un producto como "${nombre}" en la categoría "${categoria}"? Responde únicamente con el número del precio en pesos colombianos (COP). Por ejemplo, si el precio es 100000 , responde "$100.000 COP".`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        res.json({ precioSugerido: text });
    } catch (error) {
        console.error("Error al recomendar precio:", error);
        res.status(500).json({ msg: "Error al generar precio con IA", error });
    }
};

// Recomienda productos según historial de compras
const recomendarProductos = async (req, res) => {
  try {
    const usuarioId = req.params.id;

    // Trae todas las ventas del usuario
    const ventas = await Venta.find({ usuario: usuarioId }).populate("productos.producto");

    if (ventas.length === 0) {
      return res.status(400).json({
        msg: "El usuario no tiene compras registradas."
      });
    }

    // Conteo de productos comprados y recopilación de categorías
    const productosCompradosIds = new Set();
    const categoriasCompradas = new Set();

    ventas.forEach(venta => {
      venta.productos.forEach(p => {
        if (p.producto) {
          productosCompradosIds.add(p.producto._id.toString());
          categoriasCompradas.add(p.producto.categoria);
        }
      });
    });

    // Buscar productos similares (misma categoría) que NO haya comprado
    const productosRecomendados = await Producto.find({
      categoria: { $in: Array.from(categoriasCompradas) },
      _id: { $nin: Array.from(productosCompradosIds) },
      estado: true
    })
      .limit(6)
      .sort({ precio: 1 }); // puedes ordenar por lo que desees: recientes, más baratos, etc.

    res.json({ productosRecomendados });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      msg: "Error al generar recomendaciones"
    });
  }
};

export {
  generarDescripcion,
  recomendarPrecio,
  recomendarProductos
};