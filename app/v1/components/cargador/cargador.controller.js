import Cargador from "../../configurations/database/models/cargador.js";

export const crearCargador = async (req, res) => {
  try {
    const cargador = await Cargador.create(req.body);

    return res.status(201).json({
      ok: true,
      mensaje: "Cargador creado correctamente",
      data: cargador,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: error.message,
    });
  }
};

export const obtenerCargadores = async (_req, res) => {
  try {
    const cargadores = await Cargador.findAll();

    return res.status(200).json({
      ok: true,
      data: cargadores,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: error.message,
    });
  }
};

export const obtenerCargador = async (req, res) => {
  try {
    const { id } = req.params;
    const cargador = await Cargador.findByPk(id);

    if (!cargador) {
      return res.status(404).json({
        ok: false,
        mensaje: "Cargador no encontrado",
      });
    }

    return res.status(200).json({
      ok: true,
      data: cargador,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: error.message,
    });
  }
};

export const actualizarCargador = async (req, res) => {
  try {
    const { id } = req.params;
    const cargador = await Cargador.findByPk(id);

    if (!cargador) {
      return res.status(404).json({
        ok: false,
        mensaje: "Cargador no encontrado",
      });
    }

    await cargador.update(req.body);

    return res.status(200).json({
      ok: true,
      mensaje: "Cargador actualizado correctamente",
      data: cargador,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: error.message,
    });
  }
};

export const eliminarCargador = async (req, res) => {
  try {
    const { id } = req.params;
    const cargador = await Cargador.findByPk(id);

    if (!cargador) {
      return res.status(404).json({
        ok: false,
        mensaje: "Cargador no encontrado",
      });
    }

    await cargador.destroy();

    return res.status(200).json({
      ok: true,
      mensaje: "Cargador eliminado correctamente",
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: error.message,
    });
  }
};
