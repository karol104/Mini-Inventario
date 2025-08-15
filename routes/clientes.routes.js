    // routes/clientes.routes.js 
    import { Router } from "express";
    import { check } from "express-validator";
    import {
        crearCliente,
        listarClientes,
        obtenerCliente,
        modificarCliente,
        eliminarCliente
    } from "../controllers/clientes.controller.js";
    import { validarCampos } from "../middlewares/validarCampos.js"; 
    import { validarJWT } from "../middlewares/validarJWT.js";     
    import clienteHelper from "../helpers/cliente.js"; 

    const router = Router();

    router.post(
        "/",
        [
            validarJWT,
            check("nombre", "El nombre es obligatorio").not().isEmpty(),
            check("direccion", "La dirección es obligatoria").not().isEmpty(),
            check("telefono", "El teléfono es obligatorio").not().isEmpty(),
            check("correo", "El correo no es válido").isEmail(),
            check("correo").custom(clienteHelper.existeCorreoCliente), 
            validarCampos
        ],
        crearCliente
    );

    router.get("/", validarJWT, listarClientes);

    router.get(
        "/:id",
        [
            validarJWT,
            check("id", "No es un ID de cliente válido").isMongoId(),
            check("id").custom(clienteHelper.existeClienteID), 
            validarCampos
        ],
        obtenerCliente
    );

    router.put(
        "/:id",
        [
            validarJWT,
            check("id", "No es un ID de cliente válido").isMongoId(),
            check("id").custom(clienteHelper.existeClienteID), 
            check("correo").optional().isEmail().withMessage("El correo debe ser válido"),
            check("correo").optional().custom(clienteHelper.existeCorreoCliente),
            validarCampos
        ],
        modificarCliente
    );

    router.delete(
        "/:id",
        [
            validarJWT,
            check("id", "No es un ID de cliente válido").isMongoId(),
            check("id").custom(clienteHelper.existeClienteID), 
            validarCampos
        ],
        eliminarCliente
    );

    export default router;
    