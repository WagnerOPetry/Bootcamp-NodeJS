// Importa a entidade Usuario
import { Usuario } from "../../domain/entities/Usuario";

// Importa o contrato do repositório
import { IUsuarioRepository } from "../../domain/repositories/IUsuarioRepository";

// Implementação em memória do repositório de usuários
export class InMemoryUsuarioRepository implements IUsuarioRepository {
  // Simula um banco de dados usando um array em memória
  private usuarios: Usuario[] = [
    new Usuario(1, "Ana", "ana@email.com", true),
    new Usuario(2, "Carlos", "carlos@email.com", false)
  ];

  // Lista todos os usuários
  async listar(): Promise<Usuario[]> {
    return this.usuarios;
  }

  // Busca usuário por id
  async buscarPorId(id: number): Promise<Usuario | null> {
    return this.usuarios.find((usuario) => usuario.id === id) || null;
  }

  // Busca usuário por email
  async buscarPorEmail(email: string): Promise<Usuario | null> {
    return this.usuarios.find((usuario) => usuario.email === email) || null;
  }

  // Cria novo usuário
  async criar(usuario: Usuario): Promise<Usuario> {
    this.usuarios.push(usuario);
    return usuario;
  }

  // Atualiza usuário existente
  async atualizar(usuario: Usuario): Promise<Usuario> {
    const indice = this.usuarios.findIndex((u) => u.id === usuario.id);

    this.usuarios[indice] = usuario;

    return usuario;
  }

  // Remove usuário
  async remover(id: number): Promise<void> {
    this.usuarios = this.usuarios.filter((usuario) => usuario.id !== id);
  }
}

/*
Por que isso existe?  É a camada que faz a “persistência”.

Hoje usamos array em memória para ensinar.
Amanhã podemos trocar isso por:

Prisma
Sequelize
PostgreSQL
MongoDB

Sem mudar o service.
*/