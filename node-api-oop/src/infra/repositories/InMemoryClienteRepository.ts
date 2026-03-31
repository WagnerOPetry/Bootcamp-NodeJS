import { Cliente } from "../../domain/entities/Cliente";
import { IClienteRepository } from "../../domain/repositories/IClienteRepository";

export class InMemoryClienteRepository implements IClienteRepository {
  private clientes: Cliente[] = [
    new Cliente(1, "João Silva", "joao.silva@example.com", 30, "12345678900", true),
    new Cliente(2, "Maria", "maria@example.com", 25, "09876543210", true)
    ];  

  async listar(): Promise<Cliente[]> {
    return this.clientes;
  }

  async buscarPorId(id: number): Promise<Cliente | null> {
    return this.clientes.find((cliente) => cliente.id === id) || null;
  }

  async buscarPorCpf(cpf: string): Promise<Cliente | null> {
    return this.clientes.find((cliente) => cliente.cpf === cpf) || null;
  }

  async criar(cliente: Cliente): Promise<Cliente> {
    this.clientes.push(cliente);
    return cliente;
  }

  async atualizar(cliente: Cliente): Promise<Cliente> {
    const index = this.clientes.findIndex((item) => item.id === cliente.id);
    if (index === -1) throw new Error("Cliente não encontrado para atualização");
    this.clientes[index] = cliente;
    return cliente;
  }

  async remover(id: number): Promise<void> {
    this.clientes = this.clientes.filter((cliente) => cliente.id !== id);
  }
}
