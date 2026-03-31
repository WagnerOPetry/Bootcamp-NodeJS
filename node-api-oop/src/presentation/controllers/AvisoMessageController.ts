import { Response } from "express";
import { AvisoMessageService } from "../../application/services/AvisoMessageService";
import { AuthenticatedRequest } from "../middlewares/remoteAuthMiddleware";
 
/**
 * Controller responsável por receber a requisição HTTP
 * e delegar ao service a publicação do aviso no Kafka.
 */
export class AvisoMessageController {
  constructor(private readonly avisoMessageService: AvisoMessageService) {}
 
  publicarAviso = async (
    req: AuthenticatedRequest,
    res: Response
  ): Promise<void> => {
    if (!req.user) {
      res.status(401).json({
        message: "Usuário não autenticado",
      });
      return;
    }
 
    const { titulo, mensagem } = req.body;
 
    await this.avisoMessageService.publicarAviso({
      titulo,
      mensagem,
      autor: req.user.email,
      role: req.user.role,
    });
 
    res.status(202).json({
      message: "Aviso enviado com sucesso para o tópico 'avisos'",
    });
  };
};
 