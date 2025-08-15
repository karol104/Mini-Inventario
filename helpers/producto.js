import Producto from "../models/producto.model.js";

const productoHelper = {
  existeProductoID: async (id, { req }) => {
    console.log("🧪 Verificando ID:", id);

    const producto = await Producto.findById(id);
    if (!producto) {
      throw new Error(`El producto con ID ${id} no existe`);
    }

    req.productoBd = producto; // Guarda el producto en la request
    return true;
  }
};

export default productoHelper;
