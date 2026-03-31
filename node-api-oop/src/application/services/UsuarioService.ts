// Importa AppError para lançar erros controlados
import { AppError } from "../../core/errors/AppError";

// Importa a entidade Usuario
import { Usuario } from "../../domain/entities/Usuario";

// Importa o contrato do repositório
import { IUsuarioRepository } from "../../domain/repositories/IUsuarioRepository";

// Tipo para criação de usuário
type CreateUsuarioDTO = {
  nome: string;
  email: string;
  ativo: boolean;
};

// Tipo para atualização de usuário
type UpdateUsuarioDTO = {
  nome?: string;
  email?: string;
  ativo?: boolean;
};

// Classe responsável pela regra de negócio
export class UsuarioService {
  // Recebe o repositório por injeção de dependência
  constructor(private readonly usuarioRepository: IUsuarioRepository) {}

  // Lista todos os usuários
  async listar(): Promise<Usuario[]> {
    return this.usuarioRepository.listar();
  }

  // Busca usuário por id
  async buscarPorId(id: number): Promise<Usuario> {
    const usuario = await this.usuarioRepository.buscarPorId(id);

    // Se não encontrou, lança erro 404
    if (!usuario) {
      throw new AppError("Usuário não encontrado", 404);
    }

    return usuario;
  }

  // Cria usuário
  async criar(data: CreateUsuarioDTO): Promise<Usuario> {
    // Verifica se já existe usuário com esse email
    const emailExistente = await this.usuarioRepository.buscarPorEmail(data.email);

    if (emailExistente) {
      throw new AppError("E-mail já cadastrado", 409);
    }

    // Cria o objeto usuário
    const usuario = new Usuario(Date.now(), data.nome, data.email, data.ativo);

    // Salva no repositório
    return this.usuarioRepository.criar(usuario);
  }

  // Atualiza usuário
  async atualizar(id: number, data: UpdateUsuarioDTO): Promise<Usuario> {
    const usuario = await this.buscarPorId(id);

    // Se o email estiver mudando, verifica duplicidade
    if (data.email && data.email !== usuario.email) {
      const emailExistente = await this.usuarioRepository.buscarPorEmail(data.email);

      if (emailExistente) {
        throw new AppError("E-mail já cadastrado", 409);
      }
    }

    // Atualiza o objeto
    usuario.atualizar(data.nome, data.email, data.ativo);

    // Persiste
    return this.usuarioRepository.atualizar(usuario);
  }

  // Remove usuário
  async remover(id: number): Promise<void> {
    // Garante que o usuário existe antes de remover
    await this.buscarPorId(id);

    await this.usuarioRepository.remover(id);
  }
}


/*
Por que isso existe?  O service é o cérebro do sistema.

Ele não fala HTTP.
Ele não sabe de Express.
Ele cuida da regra de negócio.

*/