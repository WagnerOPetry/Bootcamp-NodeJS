// Importa Router do Express
import { Router } from "express";

// Importa o controller
import { UsuarioController } from "../controllers/UsuarioController";

// Importa o service
import { UsuarioService } from "../../application/services/UsuarioService";


// Importa o repositório em memória
import { InMemoryUsuarioRepository } from "../../infra/repositories/InMemoryUsuarioRepository";


// Importa middleware de validação
import { validate } from "../middlewares/validationMiddlewares";


// Importa schemas de validação
import { createUsuarioSchema, updateUsuarioSchema } from "../../application/dtos/UsuarioSchemas";



// Cria objeto de rotas
const router = Router();

// Instancia o repositório
const usuarioRepository = new InMemoryUsuarioRepository();

// Instancia o service
const usuarioService = new UsuarioService(usuarioRepository);

// Instancia o controller
const usuarioController = new UsuarioController(usuarioService);

// Rota para listar todos os usuários
router.get("/usuarios", usuarioController.listar);

// Rota para buscar usuário por id
router.get("/usuarios/:id", usuarioController.buscarPorId);

// Rota para criar usuário, com validação antes do controller
router.post("/usuario", validate(createUsuarioSchema), usuarioController.criar);

// Rota para atualizar usuário, com validação antes do controller
router.put("/usuario/:id", validate(updateUsuarioSchema), usuarioController.atualizar);

// Rota para remover usuário
router.delete("/usuario/:id", usuarioController.remover);

// Exporta as rotas
export default router;