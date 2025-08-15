    // routes/auth.routes.js 
    import { Router } from "express";
    import { check } from "express-validator";
    import { registrar, login } from "../controllers/autenticador.controller.js";
    import { validarCampos } from "../middlewares/validarCampos.js"; 
    import usuarioHelper from "../helpers/usuario.js"; 

    const router = Router();

    router.post(
        "/register",
        [
            check("nombre", "El nombre es obligatorio").not().isEmpty(),
            check("correo", "El correo no es válido").isEmail(),
            check("correo").custom(usuarioHelper.existeCorreo), 
            check("password", "La contraseña debe tener al menos 6 caracteres").isLength({ min: 6 }),
            validarCampos
        ],
        registrar
    );

    router.post(
        "/login",
        [
            check("correo", "El correo es obligatorio").isEmail(),
            check("password", "La contraseña es obligatoria").not().isEmpty(),
            validarCampos
        ],
        login
    );

    export default router;
    