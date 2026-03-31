// Importa a entidade Usuario
import { Usuario } from "../entities/Usuario";

// Interface que define o contrato do repositório de usuários
export interface IUsuarioRepository {
  // Retorna todos os usuários
  listar(): Promise<Usuario[]>;

  // Busca usuário por id
  buscarPorId(id: number): Promise<Usuario | null>;

  // Busca usuário por email
  buscarPorEmail(email: string): Promise<Usuario | null>;

  // Salva um novo usuário
  criar(usuario: Usuario): Promise<Usuario>;

  // Atualiza um usuário existente
  atualizar(usuario: Usuario): Promise<Usuario>;

  // Remove um usuário pelo id
  remover(id: number): Promise<void>;
}

/*
Por que isso existe

A interface define um contrato.

O service não precisa saber como os dados são salvos.
Ele só sabe que existe um repositório que consegue:

listar
buscar
criar
atualizar
remover

Isso reduz acoplamento.
*/