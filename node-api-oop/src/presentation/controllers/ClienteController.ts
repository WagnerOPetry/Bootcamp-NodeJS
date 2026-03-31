import { NextFunction, Request, Response } from "express";
import { ClienteService } from "../../application/services/ClienteService";

export class ClienteController {
  constructor(private readonly clienteService: ClienteService) {}

  listar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const clientes = await this.clienteService.listar();
      res.json(clientes);
    } catch (error) {
      next(error);
    }
  };

  buscarPorId = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      const cliente = await this.clienteService.buscarPorId(id);
      res.json(cliente);
    } catch (error) {
      next(error);
    }
  };

  criar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const cliente = await this.clienteService.criar(req.body);
      res.status(201).json(cliente);
    } catch (error) {
      next(error);
    }
  };

  atualizar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      const cliente = await this.clienteService.atualizar(id, req.body);
      res.json(cliente);
    } catch (error) {
      next(error);
    }
  };

  remover = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      await this.clienteService.remover(id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}
