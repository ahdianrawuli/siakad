class HttpError extends Error {
    public statusCode: number;
    public data: any;
  
    constructor(message: string, statusCode: number = 500, data: any = null) {
        super(message);
        this.name = 'HttpError';
        this.statusCode = statusCode;
        this.data = JSON.stringify(data);
    
        Object.setPrototypeOf(this, HttpError.prototype);
    }
}
  
export default HttpError;