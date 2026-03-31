import { Router } from "express";
import { AvisoMessageController } from "../controllers/AvisoMessageController";
import { AvisoMessageService } from "../../application/services/AvisoMessageService";
import { validateRemoteJWT } from "../middlewares/remoteAuthMiddleware";

const router = Router();

// Instanciando o service e o controller
const avisoMessageService = new AvisoMessageService();
const avisoMessageController = new AvisoMessageController(avisoMessageService);

/*
Endpoin protegido:
- exige JWT válido
- a regra de admin sera aplicada no service, garantindo que mesmo que o endpoint seja chamado, somente usuários com role "admin" poderão publicar avisos.
*/

router.post(
  "/messages/avisos",
  validateRemoteJWT, // Middleware para validar o JWT e extrair as informações do usuário
  avisoMessageController.publicarAviso // Controller para lidar com a requisição
);

export default router;