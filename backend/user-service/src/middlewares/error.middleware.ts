function errorHandler(err: any, req: any, res: any, next: any) {
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';
    const data = err.data || null;
  
    console.error(`[ERROR] ${req.method} ${req.url}`, err);
  
    // Respond to client
    res.status(statusCode).json({
        success: false,
        message: statusCode >= 500
            ? 'Something went wrong'
            : message || 'Error',
        data,
        ...(process.env.NODE_ENV !== 'PRODUCTION' && { stack: err.stack }),
    });
}

export default errorHandler;