import express, { Request, Response } from 'express';
import { users } from '../../data/users';
import bcrypt from 'bcrypt';
import { generateAccessToken, generateRefreshToken, revokedAccessTokens, revokedRefreshTokens, verifyAccessToken } from '../../auth/tokens';

const router = express.Router();

router.get("/auth/validate", (req: Request, res: Response) => {
    const authHeader = req.headers.authorization;


    if (!authHeader?.startsWith("Bearer ")) {
        res.status(400).json({
            message: "Token ausente ou mal formatado",
            valid: false
        });
        return;
    }

    const token = authHeader.substring(7);

    try {
        const payload = verifyAccessToken(token);

        res.json({
            valid: true,
            user: {
                id: String(payload.sub),
                email: payload.email,
                role: payload.role
            }
        });
    } catch(error) {
        console.error(error);
        res.status(400).json({
            valid: false,
            message: "Token inválido, expirado ou revogado"
        });
    }
});

router.post('/auth/login', async (req: Request, res: Response) => {
    const {email, password} = req.body as {email?: string, password?: string};

    if (!email || !password) {
        res.status(400).json({
            message: "Email e senha são obrigatórios"
        });
        return;
    }


    const user = users.find(u => u.email === email);

    if (!user?.ativo) {
        res.status(401).json({
            message: "Credencial inválida"
        });
        return;
    }

    const passwordOk = await bcrypt.compare(password, user.passwordHash);

    if (!passwordOk) {
        res.status(401).json({
            message: "Credencial inválida"
        });
        return;
    }

    const accessToken = generateAccessToken({
        sub: user.id,
        email: user.email,
        role: user.role
    });

    const refreshToken = generateRefreshToken(user.id);

    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        path: "/auth"
    }).status(200).json({
        accessToken,
        tokenType: "Bearer",
        expiresIn: "15m"
    });
});

router.post("/auth/logout", (req: Request, res: Response) => {
    const refreshToken = req.cookies.refreshToken as string | undefined;
    const authHeader = req.headers.authorization;

    const accessToken = authHeader?.startsWith("Bearer ") && authHeader.substring(7);

    if (refreshToken) {
        revokedRefreshTokens.add(refreshToken);
    }

    if (accessToken) {
        revokedAccessTokens.add(accessToken);
    }

    res.clearCookie("refreshToken", { path: "/auth" }).status(200).json({
        message: "Logout realizado com sucesso!"
    });
});

export default router;