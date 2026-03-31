import { AppError } from "../../core/errors/AppError";
import { Cliente } from "../../domain/entities/Cliente";
import { IClienteRepository } from "../../domain/repositories/IClienteRepository";

type CreateClienteDTO = {
  nome: string;
  email: string;
  idade: number;
  cpf: string;
  ativo: boolean;
};

type UpdateClienteDTO = {
  nome?: string;
  email?: string;
  idade?: number;
  cpf?: string;
  ativo?: boolean;
};

export class ClienteService {
  private static nextId = 3; // começa em 3 porque já existem clientes 1 e 2 no repositório de memória

  constructor(private readonly clienteRepository: IClienteRepository) {}

  async listar(): Promise<Cliente[]> {
    return this.clienteRepository.listar();
  }

  async buscarPorId(id: number): Promise<Cliente> {
    const cliente = await this.clienteRepository.buscarPorId(id);
    if (!cliente) throw new AppError("Cliente não encontrado", 404);
    return cliente;
  }

  async criar(data: CreateClienteDTO): Promise<Cliente> {
    if (!data.nome || !data.email || !data.idade || !data.cpf) {
      throw new AppError("Campos obrigatórios do cliente faltando", 400);
    }

    const cpfExistente = await this.clienteRepository.buscarPorCpf(data.cpf);
    if (cpfExistente) {
      throw new AppError("CPF já cadastrado", 409);
    }

    const cliente = new Cliente(ClienteService.nextId++, data.nome, data.email, data.idade, data.cpf, data.ativo);
    return this.clienteRepository.criar(cliente);
  }

  async atualizar(id: number, data: UpdateClienteDTO): Promise<Cliente> {
    const cliente = await this.buscarPorId(id);

    if (data.cpf && data.cpf !== cliente.cpf) {
      const cpfExistente = await this.clienteRepository.buscarPorCpf(data.cpf);
      if (cpfExistente) {
        throw new AppError("CPF já cadastrado", 409);
      }
    }

    cliente.atualizar(data.nome, data.email, data.idade, data.cpf, data.ativo);
    return this.clienteRepository.atualizar(cliente);
  }

  async remover(id: number): Promise<void> {
    await this.buscarPorId(id);
    return this.clienteRepository.remover(id);
  }
}
