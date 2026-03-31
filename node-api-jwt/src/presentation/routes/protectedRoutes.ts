import express, { Request, Response } from 'express';
import { authenticateJWT } from '../../auth/middlewares/authMiddleware';
import { AuthenticatedRequest } from '../../common/types/AuthenticadedRequest';
import { requireRole } from '../../auth/middlewares/roleMiddleware';
import { UserRole } from '../../common/enums/UserRole';

const router = express.Router();

router.get("/me", authenticateJWT, (req: AuthenticatedRequest, res: Response) => {
    res.status(200).json({
        id: req.user?.id,
        email: req.user?.email,
        role: req.user?.role
    });
});

router.get("/admin", authenticateJWT, requireRole(UserRole.ADMIN), (req: Request, res: Response) => {
    res.json({
        message: "Área administrativa autorizada"
    });
});

export default router;