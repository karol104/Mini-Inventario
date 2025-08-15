    // routes/ventas.routes.js (DESPUÉS)
    import { Router } from "express";
    import { check } from "express-validator"; // Necesario para validar ID
    import { validarCampos } from "../middlewares/validarCampos.js"; // Necesario para validar ID
    import {
        registrarVenta,
        listarVentas,
        obtenerVenta,
        ventasPorCliente,
        ventasPorProducto
    } from "../controllers/ventas.controller.js";
    import { validarJWT } from "../middlewares/validarJWT.js"; // <-- ¡Ruta ajustada!
    import ventaHelper from "../helpers/venta.js"; // <-- ¡NUEVO HELPER PARA VENTAS! (ver nota abajo)
    import clienteHelper from "../helpers/cliente.js"; // Para validar idCliente
    import productoHelper from "../helpers/producto.js"; // Para validar idProducto

    const router = Router();

   router.post(
    "/",
    [
        validarJWT,
        check("productos", "El campo 'productos' es requerido").isArray().notEmpty(),
        check("total", "El campo 'total' es requerido").isNumeric().notEmpty(),
        validarCampos
    ],
    registrarVenta
);


    router.get("/reporte-productos", validarJWT, ventasPorProducto); // No requiere ID en params

    router.get("/", validarJWT, listarVentas); // No requiere ID en params

    router.get(
        "/cliente/:idCliente",
        [
            validarJWT,
            check("idCliente", "No es un ID de cliente válido").isMongoId(),
            check("idCliente").custom(clienteHelper.existeClienteID), // <-- ¡Helper para existencia de cliente!
            validarCampos
        ],
        ventasPorCliente
    );

    router.get(
        "/:id",
        [
            validarJWT,
            check("id", "No es un ID de venta válido").isMongoId(),
            check("id").custom(ventaHelper.existeVentaID), // <-- ¡Helper para existencia de venta!
            validarCampos
        ],
        obtenerVenta
    );

    export default router;
    