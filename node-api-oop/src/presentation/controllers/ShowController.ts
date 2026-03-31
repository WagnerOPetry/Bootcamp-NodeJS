import { NextFunction, Request, Response } from "express";
import { ShowService } from "../../application/services/ShowService";

export class ShowController {
  constructor(private readonly showService: ShowService) {}

  listar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const shows = await this.showService.listar();
      res.json(shows);
    } catch (error) {
      next(error);
    }
  };

  listarDisponiveis = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const shows = await this.showService.listarDisponiveis();
      res.json(shows);
    } catch (error) {
      next(error);
    }
  };

  buscarPorId = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = Number(req.params.id);
      const show = await this.showService.buscarPorId(id);
      res.json(show);
    } catch (error) {
      next(error);
    }
  };

  criar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const show = await this.showService.criar(req.body);
      res.status(201).json(show);
    } catch (error) {
      next(error);
    }
  };
}
