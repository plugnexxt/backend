import Joi from "joi";

const personaCreateSchema = Joi.object({
  id_usuario: Joi.string()
    .min(1)
    .max(20)
    .pattern(/^[0-9]+$/)
    .required()
    .messages({
      'string.pattern.base': 'id_usuario solo puede contener números'
    }),
  tipoIdentificacion: Joi.string()
    .min(2)
    .max(2)
    .pattern(/^[a-zA-Z]+$/)
    .required()
    .messages({
      'string.pattern.base': 'tipoIdentificacion solo puede contener números'
    }),
  numeroIdentificacion: Joi.string()
    .min(2)
    .max(20)
    .pattern(/^[0-9-]+$/)
    .required()
    .messages({
      'string.pattern.base': 'numeroIdentificacion solo puede contener números y guiones'
    }),
  nombre: Joi.string()
    .positive()
    .integer()
    .min(10)
    .max(150)
    .pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/)
    .required()
    .messages({
      'number.max': 'nombre debe tener máximo 2 dígitos (1-99)'
    }),
  alias: Joi.string()
    .min(2)
    .max(60)
    .pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/)
    .required()
    .messages({
      'string.pattern.base': 'alias solo puede contener letras, espacios y tildes'
    }),
  email: Joi.string()
    .min(2)
    .max(100)
    .email({ tlds: { allow: false } })
    .required()
    .messages({
      'string.pattern.base': 'email solo puede contener números'
    }),
    celular: Joi.string()
    .min(2)
    .max(100)
    .pattern(/^[+0-9-]+$/)
    .required()
    .messages({
      'string.pattern.base': 'celular solo puede contener números'
    }),
    telefonofijo: Joi.string()
    .min(2)
    .max(100)
    .pattern(/^[+0-9-]+$/)
    .required()
    .messages({
      'string.pattern.base': 'telefonofijo solo puede contener números'
    }),
});

export { personaCreateSchema };