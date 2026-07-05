import Joi from "joi";

const cargadorCreateSchema = Joi.object({
  id_Cargador: Joi.string()
    .max(20)
    .pattern(/^[0-9]+$/)
    .required()
    .messages({
      "string.pattern.base": "El id_Cargador solo puede contener números.",
      "any.required": "El id_Cargador es obligatorio."
    }),

  telefono: Joi.string()
    .min(7)
    .max(20)
    .pattern(/^[+0-9]+$/)
    .required()
    .messages({
      "string.pattern.base": "El teléfono solo puede contener números y el signo +.",
      "any.required": "El teléfono es obligatorio."
    }),

  id_dirrecion: Joi.number()
    .integer()
    .required()
    .messages({
      "number.base": "El id_dirrecion debe ser un número entero.",
      "any.required": "El id_dirrecion es obligatorio."
    }),

  velocidadCarga: Joi.string()
    .min(2)
    .max(50)
    .required()
    .messages({
      "string.empty": "La velocidad de carga es obligatoria."
    }),

  costoCarga: Joi.number()
    .precision(2)
    .positive()
    .required()
    .messages({
      "number.base": "El costo de carga debe ser un número.",
      "number.positive": "El costo debe ser mayor que cero."
    }),

  proveedor_de_energia: Joi.string()
    .min(2)
    .max(100)
    .required()
    .messages({
      "string.empty": "El proveedor de energía es obligatorio."
    }),

  marca_de_cargador: Joi.string()
    .min(2)
    .max(50)
    .required()
    .messages({
      "string.empty": "La marca del cargador es obligatoria."
    }),

  certificado_retier: Joi.boolean()
    .default(false)
});

export { cargadorCreateSchema };