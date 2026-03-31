import AuthUser from "../entities/AuthUser";

export default interface IAuthRepository {
    buscarPorEmail(email: string): Promise<AuthUser | null>;

    buscarPorId(id: string): Promise<AuthUser | null>;
}