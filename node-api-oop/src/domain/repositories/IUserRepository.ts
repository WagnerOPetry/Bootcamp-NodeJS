import { User } from "../entities/User";

export interface IUserRepository {
    listar(): Promise<User[]>;
    buscarPorId(id: string): Promise<User | null>;
    buscarPorEmail(email: string): Promise<User | null>;
    criar(user: User): Promise<User>;
    atualizar(user: User): Promise<User>;

};