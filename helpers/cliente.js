// helpers/cliente.js
import Cliente from "../models/cliente.model.js";
const clienteHelper = {
  existeClienteID: async (id, { req }) => {
    console.log('DEBUG: existeClienteID - ID recibido:', id); 
    try {
        const existe = await Cliente.findById(id);
        console.log('DEBUG: existeClienteID - Resultado de findById:', existe); 
        if (!existe) {
            throw new Error(`El cliente con ID ${id} no existe`);
        }
        req.clienteBd = existe;
        return true;
    } catch (error) {
        console.error('ERROR en existeClienteID:', error);
        throw new Error(`Error interno al verificar cliente con ID ${id}: ${error.message}`);
    }
  },
  existeCorreoCliente: async (correo, { req }) => {
    console.log('DEBUG: existeCorreoCliente - Correo recibido:', correo); 
    if (!correo) return true;
    try {
        const existe = await Cliente.findOne({ correo });
        console.log('DEBUG: existeCorreoCliente - Resultado de findOne:', existe); 
        if (existe) {
          if (req.method === "PUT") {
            if (req.clienteBd && existe.correo !== req.clienteBd.correo) {
              throw new Error(`Ya existe ese correo para otro cliente: ${correo}`);
            }
          } else {
            throw new Error(`Ya existe ese correo para un cliente: ${correo}`);
          }
        }
        return true;
    } catch (error) {
        console.error('ERROR en existeCorreoCliente:', error); // <-- Captura errores de la DB
        throw new Error(`Error interno al verificar correo ${correo}: ${error.message}`);
    }
  },
};
export default clienteHelper;
