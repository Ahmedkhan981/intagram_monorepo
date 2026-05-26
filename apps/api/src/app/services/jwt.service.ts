
import jwt, { type JwtPayload } from "jsonwebtoken";

const MILLISECONDS_PER_SECOND = 1000;
const ACCESS_TOKEN_EXPIRY = 15 * 60 * MILLISECONDS_PER_SECOND; // 15 minutes
const REFRESH_TOKEN_EXPIRY = 7 * 24 * 60 * 60 * MILLISECONDS_PER_SECOND; // 7 days

/**
 * Generic JWT Types
 * These interfaces allow developers to extend payload types as needed.
 */

export interface AccessTokenPayload<T = Record<string, unknown>> {
  id: number;
  username: string;
  email: string;
  sessionId: number | string;
  data?: T;
}

export interface Token<T = Record<string, unknown>> extends JwtPayload {
  id?: number;
  username?: string;
  email?: string;
  sessionId?: number | string;
  data?: T;
  iat?: number;
  exp?: number;
}


/**
 * Generate Access Token
 */
export const generateAccessToken = ({ id, username, email, sessionId, data }: AccessTokenPayload) => {
  const secret = process.env.ACCESS_TOKEN_JWT_SECRET_KEY || "default_access_secret";
  return jwt.sign({ id, username, email, sessionId, data }, secret, {
    expiresIn: ACCESS_TOKEN_EXPIRY / MILLISECONDS_PER_SECOND,
  });
};

/**
 * Generate Refresh Token
 */
export const generateRefreshToken = (sessionId: number | string) => {
  const secret = process.env.REFRESH_TOKEN_JWT_SECRET_KEY || "default_refresh_secret";
  return jwt.sign({ sessionId }, secret, {
    expiresIn: REFRESH_TOKEN_EXPIRY / MILLISECONDS_PER_SECOND,
  });
};

/**
 * Verify Access Token
 */
export const verifyAccessToken = (token: string): Token => {
  const secret = process.env.ACCESS_TOKEN_JWT_SECRET_KEY || "default_access_secret";
  return jwt.verify(token, secret) as Token;
};

/**
 * Verify Refresh Token
 */
export const verifyRefreshToken = (token: string): Token => {
  const secret = process.env.REFRESH_TOKEN_JWT_SECRET_KEY || "default_refresh_secret";
  return jwt.verify(token, secret) as Token;
};
