import AuthUser from "../../domain/entities/AuthUser";
import IAuthRepository from "../../domain/repositories/IAuthRepository";
import { AuthUserModel } from "../database/mongoose/models/AuthUserModel";

export default class AuthUserRepository implements IAuthRepository {
    async buscarPorEmail(email: string): Promise<AuthUser | null> {
        const user = await AuthUserModel.findOne({ email }).lean();

        if (!user) return null;

        console.log(user);

        return new AuthUser(
            String(user._id),
            user.name,
            user.email,
            user.passwordHash,
            user.role,
            user.active,
            user.createdAt,
            user.updatedAt
        );
    }

    async buscarPorId(id: string): Promise<AuthUser | null> {
        const user = await AuthUserModel.findById(id).lean();

        if (!user) return null;

        return new AuthUser(
            String(user._id),
            user.name,
            user.email,
            user.passwordHash,
            user.role,
            user.active,
            user.createdAt,
            user.updatedAt
        );
    }
}