import express from 'express';
import AuthUserRepository from '../../infra/repositories/AuthUserRepository';
import { AuthService } from '../../application/services/AuthService';
import AuthController from '../controllers/AuthController';

const router = express.Router();
 
const authUserRepository = new AuthUserRepository();
const authService = new AuthService(authUserRepository);
const authController = new AuthController(authService);
 
router.post("/user/login", authController.login);
router.get("/user/validate", authController.validate);
router.post("/user/refresh", authController.refresh);
router.post("/user/logout", authController.logout);
 
export default router;