import { NextFunction, Request, Response } from "express";
import { verifyAccessToken } from "../tokens";
import { UserRole } from "../../common/enums/UserRole";
import { AuthenticatedRequest } from "../../common/types/AuthenticadedRequest";
 
export function authenticateJWT(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
    const authHeader = req.headers.authorization;
    
    if (!authHeader?.startsWith("Bearer ")) {
        res.status(401).json({ message: "Token ausente ou mal formatado" });
        return;
    }
    
    const token = authHeader.substring(7);
    
    try {
        // Descriptografa o token e pega os dados do usuário
        const payload = verifyAccessToken(token);

        // Adiciona os dados na prop `user` da requisição (Request)
        req.user = {
            id: String(payload.sub),
            email: typeof payload.email === "string" ? payload.email : undefined,
            role:
                payload.role === UserRole.ADMIN || payload.role === UserRole.USER
                ? payload.role
                : undefined,
        };
    
        next();
    } catch {
        res.status(401).json({ message: "Token inválido ou expirado" });
    }
}
 
export function requireRole(role: UserRole) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      res.status(401).json({ message: "Não autenticado" });
      return;
    }
 
    if (req.user.role !== role) {
      res.status(403).json({ message: "Acesso negado" });
      return;
    }
 
    next();
  };
}