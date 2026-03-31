import bcrypt from 'bcrypt';
import IAuthRepository from '../../domain/repositories/IAuthRepository';
import { User } from '../../common/types/User.types';
import { UserRole } from '../../common/enums/UserRole';
import AppError from '../../core/errors/AppError';
import { generateAccessToken, generateRefreshToken } from '../../auth/tokens';

interface LoginResponse {
    accessToken: string;
    refreshToken: string,
    user: {
        id: string,
        name: string,
        email: string,
        role: UserRole
    };
}

interface GetUserByIdResponse {
    id: string,
    name: string,
    email: string,
    role: UserRole,
    active: boolean
}

export class AuthService {
    constructor(
        private readonly authUserRepository: IAuthRepository
    ) {}

    async login(email: string, password: string): Promise<LoginResponse> {
        const user = await this.authUserRepository.buscarPorEmail(email);

        if (!user) {
            throw new AppError("Credencial inválida", 400);
        }

        if (!user?.active) {
            throw new AppError("Usuário inativo!", 400);
        }

        const passwordOk = await bcrypt.compare(password, user.passwordHash);

        if (!passwordOk) {
            throw new AppError("Credencial inválida!", 400);
        }

        const userId = user.id!;

        const accessToken = generateAccessToken({
            sub: userId,
            email: user.email,
            role: user.role
        });

        const refreshToken = generateRefreshToken(userId);

        return {
            accessToken,
            refreshToken,
            user: {
                id: userId,
                name: user.name,
                email: user.email,
                role: user.role
            }
        }
    }

    async getUserById(id: string): Promise<GetUserByIdResponse> {
        const user = await this.authUserRepository.buscarPorId(id);

        if (!user) {
            throw new AppError("Usuário não encontrado!", 404);
        }

        if (!user.active) {
            throw new AppError("Usuário inativo!", 400);
        }

        return {
            id: user.id!,
            name: user.name,
            email: user.email,
            role: user.role,
            active: user.active
        }
    }
}