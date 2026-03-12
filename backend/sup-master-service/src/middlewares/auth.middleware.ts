import jwt from 'jsonwebtoken';
import HttpError from '../utils/error-handler.utils';

export const authenticate = (
  req: any,
  res: any,
  next: any
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new HttpError('Authorization header missing or malformed', 401);
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET as string);
    req.user_data = decoded?.data || null;
    next();
  } catch (err: any) {
    console.log('Error : ', err)
    throw new HttpError(err.name === 'TokenExpiredError' ? 'Token expired' : 'Invalid token', 401)
    // return res.status(401).json({ message: err.name === 'TokenExpiredError' ? 'Token expired' : 'Invalid token' });
  }
};