import { NextFunction, Request, Response } from "express";
import { UserRole } from "../../common/enums/UserRole";
import { verifyAccessToken } from "../tokens";
import { AuthenticatedRequest } from "../../common/types/AuthenticadedRequest";
 
export function authenticateJWT(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;
 
  console.log("Authorization recebido:", authHeader);
 
  if (!authHeader?.startsWith("Bearer ")) {
    res.status(401).json({ message: "Token ausente ou mal formatado" });
    return;
  }
 
  const token = authHeader.substring(7);
 
  try {
    const payload = verifyAccessToken(token);
 
    req.user = {
      id: String(payload.sub),
      ...(typeof payload.email === "string" ? { email: payload.email } : {}),
      ...(payload.role === UserRole.ADMIN || payload.role === UserRole.USER
        ? { role: payload.role }
        : {}),
    };
 
    next();
  } catch (error) {
    console.log("Erro ao validar token:", error);
    res.status(401).json({ message: "Token inválido ou expirado" });
  }
}