import { Router } from "express";

import {

  crearUsuario,
  obtenerUsuarios,
  obtenerUsuario,
  actualizarUsuario,
  eliminarUsuario,
  login

} from "./usuario.controller.js";

import {

  crearUsuarioSchema,
  actualizarUsuarioSchema,
  loginSchema

} from "../../configurations/schemas/usuario.schema.js";

import {validarSchema } from "../../configurations/middlewares/validate-schema.js";

const router = Router();

router.get("/", obtenerUsuarios);

router.get("/:id", obtenerUsuario);

router.post(

  "/",

  validarSchema(crearUsuarioSchema),

  crearUsuario

);

router.delete("/:id", eliminarUsuario);

router.put("/:id", validarSchema(actualizarUsuarioSchema), actualizarUsuario);

router.post(

  "/login",

  validarSchema(loginSchema),

  login

);

export default router;