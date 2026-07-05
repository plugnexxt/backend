import Joi from "joi";

const vehiculoCreateSchema = Joi.object({
  id_usuario: Joi.string()
    .max(20)
    .pattern(/^[0-9]+$/)
    .required()
    .messages({
      "string.pattern.base": "El id_usuario solo puede contener números.",
      "string.empty": "El id_usuario es obligatorio."
    }),

  placa: Joi.string()
    .min(6)
    .max(20)
    .pattern(/^[A-Z0-9]+$/)
    .required()
    .messages({
      "string.pattern.base": "La placa solo puede contener letras mayúsculas y números."
    }),

  marca: Joi.string()
    .min(2)
    .max(50)
    .required()
    .messages({
      "string.empty": "La marca es obligatoria."
    }),

  modelo: Joi.string()
    .min(1)
    .max(150)
    .required()
    .messages({
      "string.empty": "El modelo es obligatorio."
    }),

  year: Joi.string()
    .length(4)
    .pattern(/^[0-9]{4}$/)
    .required()
    .messages({
      "string.pattern.base": "El año debe tener 4 dígitos."
    }),

  bateriaTamaño: Joi.string()
    .max(50)
    .required()
    .messages({
      "string.empty": "El tamaño de la batería es obligatorio."
    }),

  tipoCarga: Joi.string()
    .max(100)
    .required()
    .messages({
      "string.empty": "El tipo de carga es obligatorio."
    })
});


const vehiculoUpdateSchema = Joi.object({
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

  placa: Joi.string()
    .min(6)
    .max(20)
    .pattern(/^[A-Z0-9]+$/)
    .required()
    .messages({
      "string.pattern.base": "La placa solo puede contener letras mayúsculas y números."
    }),

  marca: Joi.string()
    .min(2)
    .max(50)
    .required()
    .messages({
      "string.empty": "La marca es obligatoria."
    }),

  modelo: Joi.string()
    .min(1)
    .max(150)
    .required()
    .messages({
      "string.empty": "El modelo es obligatorio."
    }),

  year: Joi.string()
    .length(4)
    .pattern(/^[0-9]{4}$/)
    .required()
    .messages({
      "string.pattern.base": "El año debe tener 4 dígitos."
    }),

  bateriaTamaño: Joi.string()
    .max(50)
    .required()
    .messages({
      "string.empty": "El tamaño de la batería es obligatorio."
    }),

  tipoCarga: Joi.string()
    .max(100)
    .required()
    .messages({
      "string.empty": "El tipo de carga es obligatorio."
    })
});
export { vehiculoCreateSchema,vehiculoUpdateSchema };