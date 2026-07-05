const logsPino = async (body, isError, message, req) => {
  const response = isError ? { error: message, body } : { message, body };

  await req.log.info(response);//esta  es la funcion encargada de guardar los logs
};

export default logsPino;
