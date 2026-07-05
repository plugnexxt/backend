import Vehiculo from "../../configurations/database/models/vehiculo.js";

export const crearVehiculo = async (req, res) => {

    try {

        const vehiculo = await Vehiculo.create(req.body);

        res.status(201).json(vehiculo);

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }
};

export const obtenerVehiculo = async (req, res) => {

    const { id } = req.params;

    const vehiculo = await Vehiculo.findByPk(id);

    if (!vehiculo) {

        return res.status(404).json({
            mensaje: "vehiculo no encontrada"
        });

    }

    res.json(vehiculo);

};

export const actualizarVehiculo= async (req, res) => {

    const { id } = req.params;

    const vehiculo = await Vehiculo.findByPk(id);

    if (!vehiculo) {

        return res.status(404).json({
            mensaje: "vehiculo no encontrada"
        });

    }

    await direccion.update(req.body);

    res.json(vehiculo);

};