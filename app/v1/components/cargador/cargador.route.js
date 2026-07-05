import { Router } from "express";

import {
  crearCargador,
  obtenerCargadores,
  obtenerCargador,
  actualizarCargador,
  eliminarCargador,
} from "./cargador.controller.js";

import { validarSchema } from "../../configurations/middlewares/validate-schema.js";
import { cargadorCreateSchema } from "../../configurations/schemas/cargador.schema.js";

const router = Router();

router.get("/", obtenerCargadores);
router.get("/:id", obtenerCargador);
router.post("/", validarSchema(cargadorCreateSchema), crearCargador);
router.put("/:id", validarSchema(cargadorCreateSchema), actualizarCargador);
router.delete("/:id", eliminarCargador);

export default router;
