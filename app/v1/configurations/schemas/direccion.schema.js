import Joi from "joi";

const direccionUpdateSchema  = Joi.object({
  id_direccion: Joi.number()
    .integer()
    .required()
    .messages({
      "number.base": "El id_direccion debe ser un número.",
      "number.integer": "El id_direccion debe ser un número entero.",
      "any.required": "El id_direccion es obligatorio."
    }),
    id_usuario: Joi.string()
    .max(20)
    .pattern(/^[0-9]+$/)
    .required()
    .messages({
      "string.pattern.base": "El id_usuario solo puede contener números.",
      "string.empty": "El id_usuario es obligatorio."
    }),

  departamento: Joi.string()
    .min(2)
    .max(100)
    .required()
    .messages({
      "string.empty": "El departamento es obligatorio.",
      "string.min": "El departamento debe tener al menos 2 caracteres.",
      "string.max": "El departamento no puede superar los 100 caracteres."
    }),

  ciudad: Joi.string()
    .min(2)
    .max(100)
    .required()
    .messages({
      "string.empty": "La ciudad es obligatoria.",
      "string.min": "La ciudad debe tener al menos 2 caracteres.",
      "string.max": "La ciudad no puede superar los 100 caracteres."
    }),

  barrio: Joi.string()
    .min(2)
    .max(100)
    .required()
    .messages({
      "string.empty": "El barrio es obligatorio.",
      "string.min": "El barrio debe tener al menos 2 caracteres.",
      "string.max": "El barrio no puede superar los 100 caracteres."
    }),

  direccion: Joi.string()
    .max(255)
    .allow("", null)
    .messages({
      "string.max": "La dirección no puede superar los 255 caracteres."
    }),

  tipo: Joi.string()
    .min(2)
    .max(50)
    .required()
    .messages({
      "string.empty": "El tipo es obligatorio.",
      "string.max": "El tipo no puede superar los 50 caracteres."
    }),

  estrato: Joi.string()
    .valid("1", "2", "3", "4", "5", "6")
    .required()
    .messages({
      "any.only": "El estrato debe ser uno de los valores: 1, 2, 3, 4, 5 o 6.",
      "any.required": "El estrato es obligatorio."
    }),

  tipoZona: Joi.string()
    .max(50)
    .allow("", null)
    .messages({
      "string.max": "El tipo de zona no puede superar los 50 caracteres."
    })
});

const direccionCreateSchema  = Joi.object({
    id_usuario: Joi.string()
    .max(20)
    .pattern(/^[0-9]+$/)
    .required()
    .messages({
      "string.pattern.base": "El id_usuario solo puede contener números.",
      "string.empty": "El id_usuario es obligatorio."
    }),

  departamento: Joi.string()
    .min(2)
    .max(100)
    .required()
    .messages({
      "string.empty": "El departamento es obligatorio.",
      "string.min": "El departamento debe tener al menos 2 caracteres.",
      "string.max": "El departamento no puede superar los 100 caracteres."
    }),

  ciudad: Joi.string()
    .min(2)
    .max(100)
    .required()
    .messages({
      "string.empty": "La ciudad es obligatoria.",
      "string.min": "La ciudad debe tener al menos 2 caracteres.",
      "string.max": "La ciudad no puede superar los 100 caracteres."
    }),

  barrio: Joi.string()
    .min(2)
    .max(100)
    .required()
    .messages({
      "string.empty": "El barrio es obligatorio.",
      "string.min": "El barrio debe tener al menos 2 caracteres.",
      "string.max": "El barrio no puede superar los 100 caracteres."
    }),

  direccion: Joi.string()
    .max(255)
    .allow("", null)
    .messages({
      "string.max": "La dirección no puede superar los 255 caracteres."
    }),

  tipo: Joi.string()
    .min(2)
    .max(50)
    .required()
    .messages({
      "string.empty": "El tipo es obligatorio.",
      "string.max": "El tipo no puede superar los 50 caracteres."
    }),

  estrato: Joi.string()
    .valid("1", "2", "3", "4", "5", "6")
    .required()
    .messages({
      "any.only": "El estrato debe ser uno de los valores: 1, 2, 3, 4, 5 o 6.",
      "any.required": "El estrato es obligatorio."
    }),

  tipoZona: Joi.string()
    .max(50)
    .allow("", null)
    .messages({
      "string.max": "El tipo de zona no puede superar los 50 caracteres."
    })
});

export { direccionCreateSchema,direccionUpdateSchema };