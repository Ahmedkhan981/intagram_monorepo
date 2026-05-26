
import type { Request, Response, NextFunction } from 'express';
    import path from 'path';

const notFoundMiddleware = (
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  res.status(404);
res.sendFile(path.join(process.cwd(), 'public', 'notFound.html'));

};

export { notFoundMiddleware };
