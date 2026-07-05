import Direccion from "../../configurations/database/models/Direccion.js";

export const crearDireccion = async (req, res) => {

    try {

        const direccion = await Direccion.create(req.body);

        res.status(201).json(direccion);

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }
};

export const obtenerDireccion = async (req, res) => {

    const { id } = req.params;

    const direccion = await Direccion.findByPk(id);

    if (!direccion) {

        return res.status(404).json({
            mensaje: "Dirección no encontrada"
        });

    }

    res.json(direccion);

};

export const actualizarDireccion = async (req, res) => {

    const { id } = req.params;

    const direccion = await Direccion.findByPk(id);

    if (!direccion) {

        return res.status(404).json({
            mensaje: "Dirección no encontrada"
        });

    }

    await direccion.update(req.body);

    res.json(direccion);

};