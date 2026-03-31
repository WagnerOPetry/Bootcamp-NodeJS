// Importa tipos do Express
import { NextFunction, Request, Response } from "express";

// Importa tipo do schema do Zod
import { ZodSchema } from "zod";

// Middleware genérico de validação
export function validate(schema: ZodSchema) {
  // Retorna uma função middleware
  return (req: Request, res: Response, next: NextFunction): void => {
    // Tenta validar o corpo da requisição
    const result = schema.safeParse(req.body);

    // Se falhar, retorna erro 400
    if (!result.success) {
      res.status(400).json({
        mensagem: "Dados inválidos",
        erros: result.error.flatten()
      });
      return;
    }

    // Substitui req.body pelos dados já validados
    req.body = result.data;

    // Continua o fluxo
    next();
  };
}


/*
Por que isso existe? Evita repetir validação em cada controller.
*/