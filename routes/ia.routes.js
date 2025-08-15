    // routes/ia.routes.js (DESPUÉS)
    import { Router } from "express";
    import {
        generarDescripcion,
        recomendarPrecio,
        recomendarProductos
    } from "../controllers/ia.controller.js";
    import { validarJWT } from "../middlewares/validarJWT.js"; // <-- ¡Ruta ajustada!
    import { check } from "express-validator"; // Necesario para validar ID
    import { validarCampos } from "../middlewares/validarCampos.js"; // Necesario para validar ID
    import usuarioHelper from "../helpers/usuario.js"; // Necesario para validar ID

    const router = Router();

    router.post("/descripcion", validarJWT, generarDescripcion);
    router.post("/precio", validarJWT, recomendarPrecio);
    // Añadimos validación para el ID en recomendaciones
    router.get(
        "/recomendaciones/:id",
        [
            validarJWT,
            check("id", "No es un ID válido").isMongoId(),
            check("id").custom(usuarioHelper.existeUsuarioID), // <-- Usamos el helper para validar que el ID exista
            validarCampos
        ],
        recomendarProductos
    );

    export default router;
    