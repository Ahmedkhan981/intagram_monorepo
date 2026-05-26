
import type { Request, Response, NextFunction } from 'express';

const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const publicPaths = ["/", "/docs", "/about"];
if (publicPaths.some((path) => req.path.startsWith(path))) {
  return next();
}
  const token = req.headers.authorization;
  if (!token) {
    return next(err);
  }
  next();
};
export { authMiddleware };
