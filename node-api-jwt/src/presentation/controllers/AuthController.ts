import { NextFunction, Request, Response } from "express";
import { AuthService } from "../../application/services/AuthService";
import { generateAccessToken, generateRefreshToken, revokedAccessTokens, revokedRefreshTokens, verifyAccessToken, verifyRefreshToken } from "../../auth/tokens";

export default class AuthController {
    constructor(private readonly authService: AuthService) {}
 
    login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { email, password } = req.body;

            console.error(`email: ${email}, senha: ${password}`);
    
            const result = await this.authService.login(email, password);
        
            res
            .cookie("refreshToken", result.refreshToken, {
                httpOnly: true,
                secure: false,
                sameSite: "lax",
                path: "/",
            })
            .status(200)
            .json({
                accessToken: result.accessToken,
                tokenType: "Bearer",
                expiresIn: "15m",
                user: result.user,
            });
        } catch(error) {
            next(error);
        }
    };
    
    validate = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        const authHeader = req.headers.authorization;
    
        if (!authHeader?.startsWith("Bearer ")) {
            res.status(401).json({
                valid: false,
                message: "Token ausente ou mal formatado",
            });
            return;
        }
    
        const token = authHeader.substring(7);
    
        try {
            const payload = verifyAccessToken(token);
        
            res.status(200).json({
                valid: true,
                user: {
                id: String(payload.sub),
                email: payload.email,
                role: payload.role,
                },
            });
        } catch(error) {
            next(error);
        }
    };
    
    refresh = async (req: Request, res: Response): Promise<void> => {
        const refreshToken = req.cookies?.refreshToken as string | undefined;
    
        if (!refreshToken) {
            res.status(401).json({ message: "Refresh token ausente" });
            return;
        }
    
        if (revokedRefreshTokens.has(refreshToken)) {
            res.status(401).json({ message: "Refresh token revogado" });
            return;
        }
    
        try {
            const payload = verifyRefreshToken(refreshToken);
        
            if (payload.tokenType !== "refresh") {
                res.status(401).json({ message: "Token inválido para refresh" });
                return;
            }
        
            const user = await this.authService.getUserById(String(payload.sub));
        
            revokedRefreshTokens.add(refreshToken);
        
            const newAccessToken = generateAccessToken({
                sub: user.id,
                email: user.email,
                role: user.role,
            });
        
            const newRefreshToken = generateRefreshToken(user.id);
        
            res
                .cookie("refreshToken", newRefreshToken, {
                httpOnly: true,
                secure: false,
                sameSite: "lax",
                path: "/auth",
                })
                .status(200)
                .json({
                accessToken: newAccessToken,
                tokenType: "Bearer",
                expiresIn: "15m",
                });
        } catch {
            res.status(401).json({ message: "Refresh token inválido ou expirado" });
        }
    };
    
    logout = async (req: Request, res: Response): Promise<void> => {
        const refreshToken = req.cookies?.refreshToken as string | undefined;
    
        const authHeader = req.headers.authorization;
        const accessToken = authHeader?.startsWith("Bearer ") && authHeader.substring(7);
    
        if (refreshToken) {
            revokedRefreshTokens.add(refreshToken);
        }
    
        if (accessToken) {
            revokedAccessTokens.add(accessToken);
        }
    
        res.clearCookie("refreshToken", { path: "/auth" }).status(200).json({
            message: "Logout realizado com sucesso",
        });
    };
}