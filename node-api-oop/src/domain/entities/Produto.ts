// Classe que representa a entidade de negócio Produto
export class Produto {
    // Construtor da classe
    constructor(
      public readonly id: string | null,
      public nome: string,
      public descricao: string,
      public preco: number,
      public ativo: boolean,
      public estoque: number
    ) {}
  
    // Método para atualizar os dados do produto
    atualizar(
      nome?: string,
      descricao?: string,
      preco?: number,
      ativo?: boolean,
      estoque?: number
    ): void {
      if (nome !== undefined) this.nome = nome;
      if (descricao !== undefined) this.descricao = descricao;
      if (preco !== undefined) this.preco = preco;
      if (ativo !== undefined) this.ativo = ativo;
      if (estoque !== undefined) this.estoque = estoque;
    }
  }