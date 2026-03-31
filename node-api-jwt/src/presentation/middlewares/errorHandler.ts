import { Request, Response } from "express";
import AppError from "../../core/errors/AppError";

export default function errorHandler(
    error: Error,
    req: Request,
    res: Response,
) {
    if (error instanceof AppError) {
        res.status(error.statusCode).json({
            message: error.message
        });

        return;
    }

    console.error(error);    

    res.status(500).json({
        message: "Erro interno no servidor"
    });
};