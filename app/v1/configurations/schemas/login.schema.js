import Joi from "joi";
const validation_body = async (body) => {
    const allowedTypeQuerys = ["login"];
    const RequiredMessage = [
      "request structure is not allowed",
      "eventType not allowed",
      "data type not allowed",
      "URL not allowed"
    ];
    const bodySchema = Joi.object({
      Data: Joi.object().required().messages({
        "any.required": RequiredMessage[0]
      }),
      TypeEvent: Joi.string()
        .valid(...allowedTypeQuerys)
        .required()
        .messages({
          "any.only": RequiredMessage[1],
          "any.required": RequiredMessage[0]
        })
    });
  
    try {
      const { Data } = body;
      await bodySchema.validateAsync(body);
      let result = "";
      result = await checkauthSchema(Data, RequiredMessage);
      return result;
    } catch (error) {
      return error; //se devuelve el error en status para que se guarde el log en el metodo que lo invoco
    }
  };
  const checkauthSchema = async (Data, errorMessage) => {
    let resultcreateImage = "";
    const genericErrorcreate = {
      "any.required": errorMessage[0],
      "string.pattern.base": errorMessage[2]
    };
    const createImageSchema = Joi.object({
      username: Joi.string()
        .pattern(/^[A-Za-z0-9 .]+$/)
        .required()
        .max(20)
        .messages(genericErrorcreate),
      password: Joi.string()
        .required()
        .min(8)
        .max(30)
        .messages(genericErrorcreate),
      token: Joi.string()
      .pattern(/^[A-Za-z0-9-_]{10,}$/)
      .required().messages(genericErrorcreate)
    })
      .unknown(false)
      .messages({
        "object.unknown": errorMessage[0]
      });
  
    try {
      resultcreateImage = await createImageSchema.validateAsync(Data);
      return resultcreateImage;
    } catch (error) {
      return error; //se devuelve el error en status para que se guarde el log en el metodo que lo invoco
    }
  };
  export {validation_body}