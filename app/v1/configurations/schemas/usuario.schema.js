import Joi from "joi";

const crearUsuarioSchema = Joi.object({

  id_usuario: Joi.number()
    .integer()
    .required(),

  tipo_usuario: Joi.string()
    .valid("NATURAL", "JURIDICA")
    .required(),

  email: Joi.string()
    .email()
    .allow(null, ""),

  celular: Joi.string()
    .pattern(/^[0-9]{10}$/)
    .allow(null, ""),

  contrasena: Joi.string()
    .min(6)
    .required()

}).custom((value, helpers) => {

  if (!value.email && !value.celular) {
    return helpers.message("Debe ingresar un correo o un celular.");
  }

  return value;

});

const actualizarUsuarioSchema = Joi.object({

  tipo_usuario: Joi.string()
    .valid("NATURAL", "JURIDICA"),

  email: Joi.string()
    .email()
    .allow(null, ""),

  celular: Joi.string()
    .pattern(/^[0-9]{10}$/)
    .allow(null, ""),

  contrasena: Joi.string()
    .min(6)

});

const loginSchema = Joi.object({

  usuario: Joi.alternatives().try(

    Joi.string().email(),

    Joi.string().pattern(/^[0-9]{10}$/)

  ).required(),

  contrasena: Joi.string().required()

});

export {
  crearUsuarioSchema,
  actualizarUsuarioSchema,
  loginSchema
};