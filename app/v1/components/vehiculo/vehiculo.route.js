import { Router } from "express";

import {
    crearVehiculo,
    obtenerVehiculo,
    actualizarVehiculo
} from "./vehiculo.controller.js";

import { validarSchema } from "../middleware/validarSchema.js";

import {
    vehiculoCreateSchema,vehiculoUpdateSchema
} from "../../configurations/schemas/vehiculo.schema.js";

const router = Router();

router.post(
    "/",
    validarSchema(direccionCreateSchema),
    crearVehiculo
);

router.get(
    "/:id",
    obtenerVehiculo
);

router.put(
    "/:id",
    validarSchema(direccionUpdateSchema),
    actualizarVehiculo
);

export default router;