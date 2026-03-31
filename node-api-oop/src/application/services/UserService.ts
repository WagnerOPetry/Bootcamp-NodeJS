import bcrypt from "bcrypt";
import { User } from "../../domain/entities/User";
import { IUserRepository } from "../../domain/repositories/IUserRepository";
import { AppError } from "../../core/errors/AppError";
 
type CreateUserDTO = {
  nome: string;
  email: string;
  password: string;
  role: "admin" | "user";
  active: boolean;
};
 
type UpdateUserDTO = {
  nome?: string;
  email?: string;
  role?: "admin" | "user";
  active?: boolean;
};
 
export class UserService {
  constructor(private readonly userRepository: IUserRepository) {}
 
  async listar(): Promise<User[]> {
    return this.userRepository.listar();
  }
 
  async buscarPorId(id: string): Promise<User> {
    const user = await this.userRepository.buscarPorId(id);
 
    if (!user) {
      throw new AppError("Usuário não encontrado", 404);
    }
 
    return user;
  }
 
  async criar(data: CreateUserDTO): Promise<User> {
    const emailExistente = await this.userRepository.buscarPorEmail(data.email);
 
    if (emailExistente) {
      throw new AppError("Já existe usuário com esse email", 409);
    }
 
    const passwordHash = await bcrypt.hash(data.password, 12);
 
    const user = new User(
      null,
      data.nome,
      data.email,
      passwordHash,
      data.role,
      data.active
    );
 
    return this.userRepository.criar(user);
  }
 
  async atualizar(id: string, data: UpdateUserDTO): Promise<User> {
    const user = await this.buscarPorId(id);
 
    if (data.email && data.email !== user.email) {
      const emailExistente = await this.userRepository.buscarPorEmail(data.email);
 
      if (emailExistente) {
        throw new AppError("Já existe usuário com esse email", 409);
      }
    }
 
    user.atualizar(data.nome, data.email, data.role, data.active);
 
    return this.userRepository.atualizar(user);
  }
 
  async desativar(id: string): Promise<User> {
    const user = await this.buscarPorId(id);
    user.desativar();
    return this.userRepository.atualizar(user);
  }
};