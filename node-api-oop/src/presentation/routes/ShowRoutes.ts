import { Router } from "express";
import { ShowController } from "../controllers/ShowController";
import { IngressosController } from "../controllers/IngressosController";
import { ShowService } from "../../application/services/ShowService";
import { InMemoryShowRepository } from "../../infra/repositories/InMemoryShowRepository";
import { InMemoryUsuarioRepository } from "../../infra/repositories/InMemoryUsuarioRepository";
import { validate } from "../middlewares/validationMiddlewares";
import { createShowSchema, createIngressosSchema } from "../../application/dtos/showSchemas";

const router = Router();

const showRepository = new InMemoryShowRepository();
const usuarioRepository = new InMemoryUsuarioRepository();
const showService = new ShowService(showRepository, usuarioRepository);

const showController = new ShowController(showService);
const ingressosController = new IngressosController(showService);

router.get("/shows", showController.listar);
router.get("/shows/disponiveis", showController.listarDisponiveis);
router.get("/shows/:id", showController.buscarPorId);
router.post("/shows", validate(createShowSchema), showController.criar);
router.post("/ingressos/comprar", validate(createIngressosSchema), ingressosController.comprar);

export default router;
