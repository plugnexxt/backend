import { Router } from "express";

import {
  crearPersonaNatural,
  obtenerPersonasNaturales,
  obtenerPersonaNatural,
  actualizarPersonaNatural,
  eliminarPersonaNatural,
} from "./personaNatural.controller.js";

const router = Router();

router.get("/", obtenerPersonasNaturales);
router.get("/:id", obtenerPersonaNatural);
router.post("/", crearPersonaNatural);
router.put("/:id", actualizarPersonaNatural);
router.delete("/:id", eliminarPersonaNatural);

export default router;
