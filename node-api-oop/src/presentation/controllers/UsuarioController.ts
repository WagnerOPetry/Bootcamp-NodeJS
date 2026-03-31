// Importa tipos do Express
import { NextFunction, Request, Response } from "express";

// Importa o service
import { UsuarioService } from "../../application/services/UsuarioService";


// Controller HTTP da entidade Usuario
export class UsuarioController {
  // Recebe o service no construtor
  constructor(private readonly usuarioService: UsuarioService) {}

  // Lista usuários
  listar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const usuarios = await this.usuarioService.listar();
      res.json(usuarios);
    } catch (error) {
      next(error);
    }
  };

  // Busca usuário por id
  buscarPorId = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      const usuario = await this.usuarioService.buscarPorId(id);
      res.json(usuario);
    } catch (error) {
      next(error);
    }
  };

  // Cria usuário
  criar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const usuario = await this.usuarioService.criar(req.body);
      res.status(201).json(usuario);
    } catch (error) {
      next(error);
    }
  };

  // Atualiza usuário
  atualizar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      const usuario = await this.usuarioService.atualizar(id, req.body);
      res.json(usuario);
    } catch (error) {
      next(error);
    }
  };

  // Remove usuário
  remover = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      await this.usuarioService.remover(id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}

/*
Por que isso existe?  O controller conversa com o mundo HTTP:

recebe request
chama service
devolve response

Ele não deve concentrar regra de negócio.
*/