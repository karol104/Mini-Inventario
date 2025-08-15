// controllers/auth.controller.js 
import Usuario from "../models/usuario.model.js"; 
import bcryptjs from "bcryptjs";
import { generarJWT } from "../helpers/generarJWT.js"; 

const registrar = async (req, res) => {
    const { nombre, correo, password } = req.body;

    try {
     
        const usuario = new Usuario({ nombre, correo, password });

        // Encriptar contraseña
        const salt = bcryptjs.genSaltSync();
        usuario.password = bcryptjs.hashSync(password, salt);

        await usuario.save();

        const token = await generarJWT(usuario.id);

        res.status(201).json({
            usuario,
            token
        });

    } catch (error) {
        console.error("Error al registrar usuario:", error); // Mejorar el log
        res.status(500).json({ msg: "Error al registrar usuario", error });
    }
};

const login = async (req, res) => {
    const { correo, password } = req.body;

    try {
        const usuario = await Usuario.findOne({ correo });

        if (!usuario || !usuario.estado) {
            return res.status(400).json({
                msg: "Usuario no existe o está inactivo"
            });
        }

        const validPassword = bcryptjs.compareSync(password, usuario.password);
        if (!validPassword) {
            return res.status(400).json({
                msg: "Contraseña incorrecta"
            });
        }

        const token = await generarJWT(usuario.id);

        res.json({ usuario, token });

    } catch (error) {
        console.error("Error al iniciar sesión:", error); // Mejorar el log
        res.status(500).json({ msg: "Error al iniciar sesión", error });
    }
};

export {
    registrar,
    login
};
