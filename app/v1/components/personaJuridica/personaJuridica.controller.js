import PersonaJuridica from "../../configurations/database/models/personajuridica.js";

export const crearPersonaJuridica = async (req, res) => {
  try {
    const personaJuridica = await PersonaJuridica.create(req.body);

    return res.status(201).json({
      ok: true,
      mensaje: "Persona jurídica creada correctamente",
      data: personaJuridica,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: error.message,
    });
  }
};

export const obtenerPersonasJuridicas = async (_req, res) => {
  try {
    const personasJuridicas = await PersonaJuridica.findAll();

    return res.status(200).json({
      ok: true,
      data: personasJuridicas,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: error.message,
    });
  }
};

export const obtenerPersonaJuridica = async (req, res) => {
  try {
    const { id } = req.params;
    const personaJuridica = await PersonaJuridica.findByPk(id);

    if (!personaJuridica) {
      return res.status(404).json({
        ok: false,
        mensaje: "Persona jurídica no encontrada",
      });
    }

    return res.status(200).json({
      ok: true,
      data: personaJuridica,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: error.message,
    });
  }
};

export const actualizarPersonaJuridica = async (req, res) => {
  try {
    const { id } = req.params;
    const personaJuridica = await PersonaJuridica.findByPk(id);

    if (!personaJuridica) {
      return res.status(404).json({
        ok: false,
        mensaje: "Persona jurídica no encontrada",
      });
    }

    await personaJuridica.update(req.body);

    return res.status(200).json({
      ok: true,
      mensaje: "Persona jurídica actualizada correctamente",
      data: personaJuridica,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: error.message,
    });
  }
};

export const eliminarPersonaJuridica = async (req, res) => {
  try {
    const { id } = req.params;
    const personaJuridica = await PersonaJuridica.findByPk(id);

    if (!personaJuridica) {
      return res.status(404).json({
        ok: false,
        mensaje: "Persona jurídica no encontrada",
      });
    }

    await personaJuridica.destroy();

    return res.status(200).json({
      ok: true,
      mensaje: "Persona jurídica eliminada correctamente",
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: error.message,
    });
  }
};
