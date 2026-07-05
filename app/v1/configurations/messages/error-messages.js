const createBadRequestMessage = () => {
  return "Request does not have the appropriate fields!";
};

const createInternalServerMessage = () => {
  return "There had been an error on server!";
};

const createUnauthorizedMessage = () => {
  return "You are Unauthorized!";
};

const createNoObjectsFoundMessage = (objectName = "Component") => {
  return `${objectName} not found`;
};

const createObjectExistsMessage = (objectName = "Component") => {
  return `${objectName} already exists!`;
};

export {
  createBadRequestMessage,
  createInternalServerMessage,
  createUnauthorizedMessage,
  createNoObjectsFoundMessage,
  createObjectExistsMessage
};
