    // routes/productos.routes.js (DESPUÉS)
    import { Router } from "express";
    import { check } from "express-validator";
    import {
        crearProducto,
        listarProductos,
        obtenerProducto,
        modificarProducto,
        eliminarProducto
    } from "../controllers/productos.controller.js";
    import { validarCampos } from "../middlewares/validarCampos.js"; // <-- ¡Ruta ajustada!
    import { validarJWT } from "../middlewares/validarJWT.js";     // <-- ¡Ruta ajustada!
    import productoHelper from "../helpers/producto.js"; // <-- ¡NUEVO HELPER PARA PRODUCTOS! (ver nota abajo)

    const router = Router();

    router.post(
        "/",
        [
            validarJWT,
            check("nombre", "El nombre es obligatorio").not().isEmpty(),
            check("categoria", "La categoría es obligatoria").not().isEmpty(),
            check("cantidad", "La cantidad debe ser un número").isNumeric(),
            check("precio", "El precio debe ser un número").isNumeric(),
            // Si el nombre del producto debe ser único, añade:
            // check("nombre").custom(productoHelper.existeNombreProducto),
            validarCampos
        ],
        crearProducto
    );

    router.get("/", validarJWT, listarProductos);

    router.get(
        "/:id",
        [
            validarJWT,
            check("id", "No es un ID de producto válido").isMongoId(),
           check("id").custom((id, meta) => productoHelper.existeProductoID(id, meta)),
            validarCampos
        ],
        obtenerProducto
    );

    router.put(
        "/:id",
        [
            validarJWT,
            check("id", "No es un ID de producto válido").isMongoId(),
            check("id").custom((id, meta) => productoHelper.existeProductoID(id, meta)),
            check("cantidad", "La cantidad debe ser un número").optional().isNumeric(),
            check("precio", "El precio debe ser un número").optional().isNumeric(),
            // Si el nombre del producto debe ser único en PUT:
            // check("nombre").optional().custom(productoHelper.existeNombreProducto),
            validarCampos
        ],
        modificarProducto
    );

    router.delete(
        "/:id",
        [
            validarJWT,
            check("id", "No es un ID de producto válido").isMongoId(),
            check("id").custom((id, meta) => productoHelper.existeProductoID(id, meta)),
            validarCampos
        ],
        eliminarProducto
    );

    export default router;
    