const createObjectCreatedMessage = (objectName) => {
  return `${objectName} created successfully`;
};

const createObjectRetrievedMessage = (objectName) => {
  return `${objectName} retrieved successfully`;
};

const createObjectUpdatedMessage = (objectName) => {
  return `${objectName} updated successfully`;
};

const createObjectDeletedMessage = (objectName) => {
  return `${objectName} deleted successfully`;
};

const createLoginMessage = () => {
  return "Successful login!";
};

export {
  createObjectCreatedMessage,
  createObjectRetrievedMessage,
  createObjectUpdatedMessage,
  createObjectDeletedMessage,
  createLoginMessage
};
