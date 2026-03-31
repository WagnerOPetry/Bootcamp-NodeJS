import { Router } from "express";
import { ClienteController } from "../controllers/ClienteController";
import { ClienteService } from "../../application/services/ClienteService";
import { InMemoryClienteRepository } from "../../infra/repositories/InMemoryClienteRepository";
import { validate } from "../middlewares/validationMiddlewares";
import { createClienteSchema, updateClienteSchema } from "../../application/dtos/ClienteSchemas";

const router = Router();

const clienteRepository = new InMemoryClienteRepository();
const clienteService = new ClienteService(clienteRepository);
const clienteController = new ClienteController(clienteService);

router.get("/clientes", (req, res, next) => {
  clienteController.listar(req, res, next);
});
router.get("/clientes/:id", clienteController.buscarPorId);
router.post("/clientes", validate(createClienteSchema), clienteController.criar);
router.put("/clientes/:id", validate(updateClienteSchema), clienteController.atualizar);
router.delete("/clientes/:id", clienteController.remover);

export default router;
