import { NextFunction, Request, Response } from "express";
import { ShowService } from "../../application/services/ShowService";

export class IngressosController {
  constructor(private readonly showService: ShowService) {}

  comprar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { clienteId, showId } = req.body;
      const result = await this.showService.comprarIngresso(clienteId, showId);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };
}
