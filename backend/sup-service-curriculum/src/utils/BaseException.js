class BaseException extends Error {
    constructor(message, statusCode) {
      super(message);
      this.statusCode = statusCode;
      this.isOperational = true;
      Error.captureStackTrace(this, this.constructor);
    }
  }
  
  const errorHandler = (err, req, res, next) => {
    const status = err.statusCode || 500;
    const message = err.message || 'Internal Server Error, Please consult with your IT Team';
    res.status(status).json({
      status,
      message
    });
  };
  
  module.exports = { BaseException, errorHandler };