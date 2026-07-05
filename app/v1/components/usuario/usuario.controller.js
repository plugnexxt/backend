import Usuario from "../../configurations/database/models/usuario.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Op } from "sequelize";
import {
jwt_key
} from "../../../environment.js";


export const registrar = async (req, res) => {

    try {

        const {
            id_usuario,
            tipo_usuario,
            email,
            celular,
            contrasena
        } = req.body;

        // Verificar que no exista el usuario
        const existe = await Usuario.findOne({
            where: {
                [Op.or]: [
                    { email },
                    { celular }
                ]
            }
        });

        if (existe) {
            return res.status(400).json({
                ok: false,
                mensaje: "El usuario ya existe."
            });
        }

        // Encriptar contraseña
        const passwordHash = await bcrypt.hash(contrasena, 10);

        // Crear usuario
        const usuario = await Usuario.create({
            id_usuario,
            tipo_usuario,
            email,
            celular,
            contrasena: passwordHash
        });

        return res.status(201).json({
            ok: true,
            mensaje: "Usuario registrado correctamente.",
            usuario
        });

    } catch (error) {

        return res.status(500).json({
            ok: false,
            mensaje: error.message
        });

    }

};


export const login = async (req, res) => {

    try {

        const { usuario, contrasena } = req.body;

        // Buscar por email o celular
        const usuarioBD = await Usuario.findOne({

            where: {

                [Op.or]: [

                    { email: usuario },

                    { celular: usuario }

                ]

            }

        });

        if (!usuarioBD) {

            return res.status(404).json({

                ok: false,

                mensaje: "Usuario no encontrado."

            });

        }

        const coincide = await bcrypt.compare(

            contrasena,

            usuarioBD.contrasena

        );

        if (!coincide) {

            return res.status(401).json({

                ok: false,

                mensaje: "Contraseña incorrecta."

            });

        }

        // Crear JWT
        const token = jwt.sign(
            {
                id_usuario: usuarioBD.id_usuario,
                tipo_usuario: usuarioBD.tipo_usuario,
            },
            jwt_key,
            { expiresIn: "30m" }
        );

        // Guardar token en BD
        await usuarioBD.update({ token });

        return res.status(200).json({
            ok: true,
            mensaje: "Inicio de sesión exitoso.",
            token,
            usuario: {
                id_usuario: usuarioBD.id_usuario,
                tipo_usuario: usuarioBD.tipo_usuario,
                email: usuarioBD.email,
                celular: usuarioBD.celular,
            },
        });

    } catch (error) {

        return res.status(500).json({

            ok: false,

            mensaje: error.message

        });

    }

};

export const logout = async (req, res) => {

    try {

        await req.usuario.update({

            token: null

        });

        return res.status(200).json({

            ok: true,

            mensaje: "Sesión cerrada correctamente."

        });

    } catch (error) {

        return res.status(500).json({

            ok: false,

            mensaje: error.message

        });

    }

};


export const perfil = async (req, res) => {

    return res.status(200).json({

        ok: true,

        usuario: req.usuario

    });

};

export const obtenerUsuarios = async (_req, res) => {
    try {
        const usuarios = await Usuario.findAll({
            attributes: { exclude: ["contrasena"] },
        });

        return res.status(200).json({ ok: true, data: usuarios });
    } catch (error) {
        return res.status(500).json({ ok: false, mensaje: error.message });
    }
};

export const obtenerUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const usuario = await Usuario.findByPk(id, {
            attributes: { exclude: ["contrasena"] },
        });

        if (!usuario) {
            return res.status(404).json({ ok: false, mensaje: "Usuario no encontrado" });
        }

        return res.status(200).json({ ok: true, data: usuario });
    } catch (error) {
        return res.status(500).json({ ok: false, mensaje: error.message });
    }
};

export const actualizarUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const usuario = await Usuario.findByPk(id);

        if (!usuario) {
            return res.status(404).json({ ok: false, mensaje: "Usuario no encontrado" });
        }

        const { contrasena, ...rest } = req.body;

        if (contrasena) {
            const hash = await bcrypt.hash(contrasena, 10);
            await usuario.update({ ...rest, contrasena: hash });
        } else {
            await usuario.update(rest);
        }

        const updated = await Usuario.findByPk(id, {
            attributes: { exclude: ["contrasena"] },
        });

        return res.status(200).json({ ok: true, mensaje: "Usuario actualizado correctamente", data: updated });
    } catch (error) {
        return res.status(500).json({ ok: false, mensaje: error.message });
    }
};

export const eliminarUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const usuario = await Usuario.findByPk(id);

        if (!usuario) {
            return res.status(404).json({ ok: false, mensaje: "Usuario no encontrado" });
        }

        await usuario.destroy();

        return res.status(200).json({ ok: true, mensaje: "Usuario eliminado correctamente" });
    } catch (error) {
        return res.status(500).json({ ok: false, mensaje: error.message });
    }
};

export const crearUsuario = registrar;