// validarJWT.js
import jwt from "jsonwebtoken";
import Usuario from "../models/usuario.model.js";

const validarJWT = async (req, res, next) => {
    const token = req.header("x-token");

    if (!token) {
        return res.status(401).json({
            msg: "No hay token en la petición"
        });
    }

    try {
        const { uid } = jwt.verify(token, process.env.SECRETORPRIVATEKEY);

        const usuario = await Usuario.findById(uid);

        if (!usuario || !usuario.estado) {
            return res.status(401).json({
                msg: "Token no válido - usuario inexistente o inactivo"
            });
        }

        req.usuario = usuario;
        next();
    } catch (error) {
        return res.status(401).json({
            msg: "Token no válido"
        });
    }
};

export { validarJWT };
