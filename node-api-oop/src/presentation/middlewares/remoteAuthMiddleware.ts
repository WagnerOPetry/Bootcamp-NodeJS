import { NextFunction, Request, Response } from "express";
import { AuthApiClient } from "../../infra/http/AuthApiClient";
 
/**
 * Tipo da requisição autenticada.
 * Depois que a API JWT validar o token, colocamos o usuário aqui.
 */
export type AuthenticatedRequest = Request & {
  user?: {
    id: string;
    email: string;
    role: "admin" | "user";
  };
};
 
/**
 * Instância única do client.
 * Assim o circuit breaker mantém estado entre as requisições.
 */
const authApiClient = new AuthApiClient();
 
/**
 * Middleware que:
 * 1. lê o header Authorization
 * 2. envia esse header para o node-api-jwt
 * 3. recebe a validação remota
 * 4. coloca o usuário autenticado no req.user
 */
export async function validateRemoteJWT(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  const authHeader = req.headers.authorization;
 
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({
      message: "Token ausente ou mal formatado",
    });
    return;
  }
 
  try {
    const result = await authApiClient.validateToken(authHeader);
 
    // Se a API JWT respondeu que o token não é válido
    if (!result.valid) {
      res.status(401).json({
        message: result.message,
      });
      return;
    }
 
    // Token válido: guardamos os dados do usuário na requisição
    req.user = result.user;
 
    next();
  } catch (error) {
    const circuitState = authApiClient.getCircuitBreakerState();
 
    res.status(503).json({
      message: "Serviço de autenticação indisponível",
      circuitBreaker: circuitState,
    });
  }
};
 