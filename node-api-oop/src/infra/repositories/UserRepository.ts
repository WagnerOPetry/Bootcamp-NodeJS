import { IUserRepository } from "../../domain/repositories/IUserRepository";
import { User } from "../../domain/entities/User";
import { UserModel } from "../models/UserModel";
 
export class UserRepository implements IUserRepository {
  async listar(): Promise<User[]> {
    const users = await UserModel.find().lean();
 
    return users.map(
      (user) =>
        new User(
          user._id.toString(),
          user.nome,
          user.email,
          user.passwordHash,
          user.role,
          user.active,
          user.createdAt,
          user.updatedAt
        )
    );
  }
 
  async buscarPorId(id: string): Promise<User | null> {
    const user = await UserModel.findById(id).lean();
 
    if (!user) return null;
 
    return new User(
      user._id.toString(),
      user.nome,
      user.email,
      user.passwordHash,
      user.role,
      user.active,
      user.createdAt,
      user.updatedAt
    );
  }
 
  async buscarPorEmail(email: string): Promise<User | null> {
    const user = await UserModel.findOne({ email }).lean();
 
    if (!user) return null;
 
    return new User(
      user._id.toString(),
      user.nome,
      user.email,
      user.passwordHash,
      user.role,
      user.active,
      user.createdAt,
      user.updatedAt
    );
  }
 
  async criar(user: User): Promise<User> {
    const created = await UserModel.create({
      nome: user.name,
      email: user.email,
      passwordHash: user.passwordHash,
      role: user.role,
      active: user.active,
    });
 
    return new User(
      created._id.toString(),
      created.nome,
      created.email,
      created.passwordHash,
      created.role,
      created.active,
      created.createdAt,
      created.updatedAt
    );
  }
 
  async atualizar(user: User): Promise<User> {
    const updated = await UserModel.findByIdAndUpdate(
      user.id,
      {
        nome: user.name,
        email: user.email,
        passwordHash: user.passwordHash,
        role: user.role,
        active: user.active,
        updatedAt: new Date(),
      },
      { new: true }
    ).lean();
 
    if (!updated) {
      throw new Error("Usuário não encontrado para atualização.");
    }
 
    return new User(
      updated._id.toString(),
      updated.nome,
      updated.email,
      updated.passwordHash,
      updated.role,
      updated.active,
      updated.createdAt,
      updated.updatedAt
    );
  }
}