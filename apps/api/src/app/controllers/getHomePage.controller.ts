
import type { Request, Response, NextFunction } from 'express';

const getHomePage = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = process.cwd() + '/public/index.html';
  res.sendFile(page);
  } catch (error) {
    next(error);
  }
};

export { getHomePage };
