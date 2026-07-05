import { Router } from "express";
import routerDireccion from "./dirrecion/direccion.route.js";
import routerPersonaNatural from "./personaNatural/personaNatural.route.js";
import routerPersonaJuridica from "./personaJuridica/personaJuridica.route.js";
import routerCargador from "./cargador/cargador.route.js";
import routerUsuario from "./usuario/usuario.route.js";


const router = Router();
router.use("/direccion", routerDireccion);
router.use("/persona-natural", routerPersonaNatural);
router.use("/persona-juridica", routerPersonaJuridica);
router.use("/cargador", routerCargador);
router.get("/usuario", routerUsuario );
export default router;
