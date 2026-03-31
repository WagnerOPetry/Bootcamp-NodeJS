import { Router } from "express";
import { ProdutoController } from "../controllers/ProdutoController";
import { ProdutoService } from "../../application/services/ProdutoService";
import { MongoProdutoRepository } from "../../infra/repositories/MongoProdutoRepository";
import { validate } from "../middlewares/validationMiddlewares";
import {
  createProdutoSchema,
  updateProdutoSchema
} from "../../application/dtos/produtoSchemas";

const router = Router();

const produtoRepository = new MongoProdutoRepository();
const produtoService = new ProdutoService(produtoRepository);
const produtoController = new ProdutoController(produtoService);

router.get("/produtos", produtoController.listar);
router.get("/produtos/:id", produtoController.buscarPorId);
router.post("/produtos", validate(createProdutoSchema), produtoController.criar);
router.put("/produtos/:id", validate(updateProdutoSchema), produtoController.atualizar);
router.delete("/produtos/:id", produtoController.remover);

export default router;