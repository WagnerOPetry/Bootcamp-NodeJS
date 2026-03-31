// Importa tipos do Express
import { NextFunction, Request, Response } from "express";

// Importa nossa classe de erro personalizada
import { AppError } from "../../core/errors/AppError";

// Middleware global de tratamento de erro
export function errorHandler(
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  // Se for erro conhecido da aplicação, responde com status controlado
  if (error instanceof AppError) {
    res.status(error.statusCode).json({
      mensagem: error.message
    });
    return;
  }

  // Loga erro interno no terminal
  console.error(error);

  // Responde erro genérico para não vazar detalhe interno
  res.status(500).json({
    mensagem: "Erro interno do servidor"
  });
}

/*
Por que isso existe?  Centraliza os erros e evita ficar tratando tudo manualmente em cada rota.

Isso também ajuda em segurança:

não vaza detalhes internos
mantém resposta padronizada

*/