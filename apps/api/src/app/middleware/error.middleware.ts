import type { Request, Response, NextFunction } from 'express';
import { HttpException } from '@/errors/HttpException';

const errorMiddleware = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (res.headersSent) return next(err);

  const isDev = (process.env.NODE_ENV || '').trim() === 'DEVELOPMENT';

  let statusCode = 500;
  let message = 'Internal Server Error';
  let description: string | undefined = undefined;

  // Detect HttpException
  if (err instanceof HttpException) {
    statusCode = err.statusCode;
    message = err.message;
    description = err.description;
  }



  // JSON fallback
  const response: any = {
    success: false,
    message,
    statusCode,
    description,
  };

  if (isDev) {
    response.debug = {
      stack: err.stack,
      cause: err.cause,
    };
  }

  return res.status(statusCode).json(response);
};

export { errorMiddleware };