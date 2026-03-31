import { NextFunction, Request, Response } from "express";
import { ProdutoService } from "../../application/services/ProdutoService";

export class ProdutoController {
  constructor(private readonly produtoService: ProdutoService) {}

  listar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const produtos = await this.produtoService.listar();
      res.json(produtos);
    } catch (error) {
      next(error);
    }
  };

  buscarPorId = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const produto = await this.produtoService.buscarPorId(String(req.params.id));
      res.json(produto);
    } catch (error) {
      next(error);
    }
  };

  criar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const produto = await this.produtoService.criar(req.body);
      res.status(201).json(produto);
    } catch (error) {
      next(error);
    }
  };

  atualizar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);  
      const produto = await this.produtoService.atualizar(String(req.params.id), req.body);
      res.json(produto);
    } catch (error) {
      next(error);
    }
  };

  remover = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await this.produtoService.remover(String(req.params.id));
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}