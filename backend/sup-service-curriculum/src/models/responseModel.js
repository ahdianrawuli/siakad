const { v4: uuidv4 } = require('uuid');

module.exports = (data, errors = null) => {
  return {
    data,
    errors,
    correlationId: uuidv4(),
    timeStamp: new Date().toISOString(),
    success: errors === null,
  };
};