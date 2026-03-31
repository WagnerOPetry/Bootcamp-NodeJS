import { Router, Response } from "express";
import {
  validateRemoteJWT,
  AuthenticatedRequest,
} from "../middlewares/remoteAuthMiddleware";
 
const router = Router();
 
/**
 * Endpoint de demonstração.
 *
 * Fluxo:
 * - recebe o token do cliente
 * - pede para o node-api-jwt validar
 * - se estiver tudo certo, responde de forma diferente conforme a role
 */
router.get(
  "/dashboard/produto",
  validateRemoteJWT,
  (req: AuthenticatedRequest, res: Response) => {
    if (!req.user) {
      res.status(401).json({
        message: "Usuário não autenticado",
      });
      return;
    }
 
    // Resposta específica para admin
    if (req.user.role === "admin") {
      res.status(200).json({
        message: "Bem-vindo ao dashboard administrativo de produtos",
        usuario: req.user.email,
        perfil: req.user.role,
        permissoes: ["listar", "criar", "atualizar", "remover"],
      });
      return;
    }
 
    // Resposta específica para user
    res.status(200).json({
      message: "Bem-vindo ao dashboard de consulta de produtos",
      usuario: req.user.email,
      perfil: req.user.role,
      permissoes: ["listar"],
    });
  }
);
 
export default router;
 