// Importa a entidade Produto
import { Produto } from "../entities/Produto";

// Interface que define o contrato do repositório de produto
export interface IProdutoRepository {
  // Lista todos os produtos
  listar(): Promise<Produto[]>;

  // Busca produto por id
  buscarPorId(id: string): Promise<Produto | null>;

  // Busca produto por nome
  buscarPorNome(nome: string): Promise<Produto | null>;

  // Cria um produto
  criar(produto: Produto): Promise<Produto>;

  // Atualiza um produto
  atualizar(produto: Produto): Promise<Produto>;

  // Remove um produto
  remover(id: string): Promise<void>;
}