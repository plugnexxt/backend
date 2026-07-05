import { Router } from "express";

import {
    crearDireccion,
    obtenerDireccion,
    actualizarDireccion
} from "./direccion.controller.js";

import { validarSchema } from "../../configurations/middlewares/validate-schema.js";

import {
    direccionCreateSchema,
    direccionUpdateSchema
} from "../../configurations/schemas/direccion.schema.js";

const router = Router();
/**
 * @openapi
 * /direccion:
 *   get:
 *     summary: Obtener todas las direcciones
 *     tags:
 *       - Direcciones
 *     responses:
 *       200:
 *         description: Lista de direcciones devuelta con éxito.
 */
router.post(
    "/",
    validarSchema(direccionCreateSchema),
    crearDireccion
);

router.get(
    "/:id",
    obtenerDireccion
);

router.put(
    "/:id",
    validarSchema(direccionUpdateSchema),
    actualizarDireccion
);

export default router;