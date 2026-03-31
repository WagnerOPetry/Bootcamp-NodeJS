import { Cliente } from "../entities/Cliente";

export interface IClienteRepository {
  listar(): Promise<Cliente[]>;
  buscarPorId(id: number): Promise<Cliente | null>;
  buscarPorCpf(cpf: string): Promise<Cliente | null>;
  criar(cliente: Cliente): Promise<Cliente>;
  atualizar(cliente: Cliente): Promise<Cliente>;
  remover(id: number): Promise<void>;
}
