import { AppError } from "../../core/errors/AppError";
import { Produto } from "../../domain/entities/Produto";
import { IProdutoRepository } from "../../domain/repositories/IProdutoRepository";

type CreateProdutoDTO = {
  nome: string;
  descricao: string;
  preco: number;
  ativo: boolean;
  estoque: number;
};

type UpdateProdutoDTO = {
  nome?: string;
  descricao?: string;
  preco?: number;
  ativo?: boolean;
  estoque?: number;
};

export class ProdutoService {
  constructor(private readonly produtoRepository: IProdutoRepository) {}

  async listar(): Promise<Produto[]> {
    return this.produtoRepository.listar();
  }

  async buscarPorId(id: string): Promise<Produto> {
    const produto = await this.produtoRepository.buscarPorId(id);

    if (!produto) {
      throw new AppError("Produto não encontrado", 404);
    }

    return produto;
  }

  async criar(data: CreateProdutoDTO): Promise<Produto> {
    const nomeExistente = await this.produtoRepository.buscarPorNome(data.nome);

    if (nomeExistente) {
      throw new AppError("Já existe produto com esse nome", 409);
    }

    const produto = new Produto(
      null,
      data.nome,
      data.descricao,
      data.preco,
      data.ativo,
      data.estoque
    );

    return this.produtoRepository.criar(produto);
  }

  async atualizar(id: string, data: UpdateProdutoDTO): Promise<Produto> {
    const produto = await this.buscarPorId(id);

    if (data.nome && data.nome !== produto.nome) {
      const nomeExistente = await this.produtoRepository.buscarPorNome(data.nome);

      if (nomeExistente) {
        throw new AppError("Já existe produto com esse nome", 409);
      }
    }

    produto.atualizar(
      data.nome,
      data.descricao,
      data.preco,
      data.ativo,
      data.estoque
    );

    return this.produtoRepository.atualizar(produto);
  }

  async remover(id: string): Promise<void> {
    await this.buscarPorId(id);
    await this.produtoRepository.remover(id);
  }
}