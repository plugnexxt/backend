import jwt from "jsonwebtoken";
import { jwt_key } from "../../../../environment.js";

const create_authorization = async (ip) => {
  let date = new Date();
  let token = jwt.sign(
    {
      creatAt: date,
      ip: ip
    },
    jwt_key,
    { expiresIn: "1h" }
  );
  return token;
};

const verify_token = (authorization, ip) => {
  let response;
  let is_valid_jwt = false;
  try {
    const decoded = jwt.verify(authorization, jwt_key);
    is_valid_jwt = decoded.ip === ip;
    response = {
      is_valid_jwt: is_valid_jwt,
      error: "Unauthorized:verify token jwt fallied"
    };
  } catch (error) {
    //se devuelve el error en status para que se guarde el log en el metodo que lo invoco
    response = {
      is_valid_jwt: false,
      error: error
    };
  }
  return response;
};

export { create_authorization, verify_token };
