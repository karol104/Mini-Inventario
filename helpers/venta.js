    // helpers/venta.js
    import Venta from "../models/venta.model.js";

      // helpers/venta.js
import Venta from "../models/venta.model.js";
const ventaHelper = {
    existeVentaID: async (id, { req }) => {
        console.log('DEBUG: existeVentaID - ID recibido:', id);
        
        // Verificar si el ID es un ID de MongoDB válido
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            throw new Error(`El ID ${id} no es un ID de venta válido`);
        }
        try {
            const existe = await Venta.findById(id);
            console.log('DEBUG: existeVentaID - Resultado de findById:', existe); 
            if (!existe) {
                throw new Error(`La venta con ID ${id} no existe`); 
            }
            req.ventaBd = existe; // Almacena la venta en req para su uso posterior
            return true;
        } catch (error) {
            console.error('ERROR en existeVentaID:', error);
            throw new Error(`Error interno al verificar venta con ID ${id}: ${error.message}`);
        }
    },
};
    export default ventaHelper;
    