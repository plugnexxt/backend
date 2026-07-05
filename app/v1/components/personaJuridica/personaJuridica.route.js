import { Router } from "express";

import {
  crearPersonaJuridica,
  obtenerPersonasJuridicas,
  obtenerPersonaJuridica,
  actualizarPersonaJuridica,
  eliminarPersonaJuridica,
} from "./personaJuridica.controller.js";

import { validarSchema } from "../../configurations/middlewares/validate-schema.js";
import { personaJuridicaSchema } from "../../configurations/schemas/personajuridica.schema.js";

const router = Router();

router.get("/", obtenerPersonasJuridicas);
router.get("/:id", obtenerPersonaJuridica);
router.post("/", validarSchema(personaJuridicaSchema), crearPersonaJuridica);
router.put("/:id", validarSchema(personaJuridicaSchema), actualizarPersonaJuridica);
router.delete("/:id", eliminarPersonaJuridica);

export default router;
