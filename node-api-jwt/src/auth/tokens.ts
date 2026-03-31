import jwt, { JwtPayload } from "jsonwebtoken";
import crypto from "node:crypto";
import { env } from "../config/env";
import { UserRole } from "../common/enums/UserRole";
import AppError from "../core/errors/AppError";
import AuthError from "../core/errors/AuthError";
 
type AccessTokenClaims = {
  sub: string;
  email: string;
  role: UserRole;
};
 
type RefreshTokenClaims = {
  sub: string;
  tokenType: "refresh";
};
 
export const revokedRefreshTokens = new Set<string>();
export const revokedAccessTokens = new Set<string>();
 
export function generateAccessToken(claims: AccessTokenClaims): string {
  return jwt.sign(claims, env.jwtAccessSecret, {
    algorithm: "HS256",
    expiresIn: "15m",
    issuer: env.jwtIssuer,
    audience: env.jwtAudience,
    jwtid: crypto.randomUUID(),
  });
}
 
export function generateRefreshToken(userId: string): string {
  const payload: RefreshTokenClaims = {
    sub: userId,
    tokenType: "refresh",
  };
 
  return jwt.sign(payload, env.jwtRefreshSecret, {
    algorithm: "HS256",
    expiresIn: "7d",
    issuer: env.jwtIssuer,
    audience: env.jwtAudience,
    jwtid: crypto.randomUUID(),
  });
}
 
export function verifyAccessToken(token: string): JwtPayload {
  if (revokedAccessTokens.size > 0 && revokedAccessTokens.has(token)) {
    throw new AuthError("Token revogado", 401);
  }
 
  return jwt.verify(token, env.jwtAccessSecret, {
    algorithms: ["HS256"],
    issuer: env.jwtIssuer,
    audience: env.jwtAudience,
  }) as JwtPayload;
}
 
export function verifyRefreshToken(token: string): JwtPayload {
  if (revokedRefreshTokens.size > 0 && revokedRefreshTokens.has(token)) {
    throw new Error("Refresh token revogado");
  }
 
  return jwt.verify(token, env.jwtRefreshSecret, {
    algorithms: ["HS256"],
    issuer: env.jwtIssuer,
    audience: env.jwtAudience,
  }) as JwtPayload;
}