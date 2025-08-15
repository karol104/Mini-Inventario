    // helpers/usuario.js
    import Usuario from "../models/usuario.model.js"; 

    const usuarioHelper = {
    
      existeUsuarioID: async (id, { req }) => {
        const existe = await Usuario.findById(id);
        if (!existe) {
          throw new Error(`El registro con ID ${id} no existe`);
        }
        req.usuariobd = existe; 
        return true;
      },

      existeCorreo: async (correo, { req }) => {
        if (!correo) return true; 

        const existe = await Usuario.findOne({ correo });
        if (existe) {
          if (req.method === "PUT") {
            if (req.usuariobd && existe.correo !== req.usuariobd.correo) {
              throw new Error(`Ya existe ese correo: ${correo}`);
            }
          } else {
            throw new Error(`Ya existe ese correo: ${correo}`);
          }
        }
        return true;
      },
    };

    export default usuarioHelper;
    