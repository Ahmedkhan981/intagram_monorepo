
import type { JwtPayload } from "jsonwebtoken";

export interface Token<T = Record<string, unknown>> extends JwtPayload {
  id: number;
  username: string;
  email: string;
  data?: T;
}

declare global {
  namespace Express {
    interface Request {
      user?: Token | null;
    }
  }
}
