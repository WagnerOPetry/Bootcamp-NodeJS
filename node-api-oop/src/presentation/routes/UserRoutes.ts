import { Router } from "express";
import { UserRepository } from "../../infra/repositories/UserRepository";
import { UserService } from "../../application/services/UserService";
import { UserController } from "../controllers/UserController";

const router = Router();

const userRepository = new UserRepository();
const userService = new UserService(userRepository);
const userController = new UserController(userService);

router.get("/users", userController.listar);
router.get("/users/:id", userController.buscarPorId);
router.post("/users", userController.criar);
router.put("/users/:id", userController.atualizar);
router.patch("/users/:id/desactivate", userController.desativar);

export default router;