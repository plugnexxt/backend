import PersonaNatural from "../../configurations/database/models/personaNatural.js";

export const crearPersonaNatural = async (req, res) => {
  try {
    const personaNatural = await PersonaNatural.create(req.body);

    return res.status(201).json({
      ok: true,
      mensaje: "Persona natural creada correctamente",
      data: personaNatural,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: error.message,
    });
  }
};

export const obtenerPersonasNaturales = async (_req, res) => {
  try {
    const personasNaturales = await PersonaNatural.findAll();

    return res.status(200).json({
      ok: true,
      data: personasNaturales,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: error.message,
    });
  }
};

export const obtenerPersonaNatural = async (req, res) => {
  try {
    const { id } = req.params;
    const personaNatural = await PersonaNatural.findByPk(id);

    if (!personaNatural) {
      return res.status(404).json({
        ok: false,
        mensaje: "Persona natural no encontrada",
      });
    }

    return res.status(200).json({
      ok: true,
      data: personaNatural,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: error.message,
    });
  }
};

export const actualizarPersonaNatural = async (req, res) => {
  try {
    const { id } = req.params;
    const personaNatural = await PersonaNatural.findByPk(id);

    if (!personaNatural) {
      return res.status(404).json({
        ok: false,
        mensaje: "Persona natural no encontrada",
      });
    }

    await personaNatural.update(req.body);

    return res.status(200).json({
      ok: true,
      mensaje: "Persona natural actualizada correctamente",
      data: personaNatural,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: error.message,
    });
  }
};

export const eliminarPersonaNatural = async (req, res) => {
  try {
    const { id } = req.params;
    const personaNatural = await PersonaNatural.findByPk(id);

    if (!personaNatural) {
      return res.status(404).json({
        ok: false,
        mensaje: "Persona natural no encontrada",
      });
    }

    await personaNatural.destroy();

    return res.status(200).json({
      ok: true,
      mensaje: "Persona natural eliminada correctamente",
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: error.message,
    });
  }
};
