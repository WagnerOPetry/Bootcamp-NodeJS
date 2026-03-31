// Representa a entidade de negócio Usuario
export class Usuario {
    // O construtor define quais dados o objeto precisa ao nascer
    constructor(
      public readonly id: number,
      public nome: string,
      public email: string,
      public ativo: boolean
    ) {}
  
    // Método responsável por atualizar os dados do usuário
    atualizar(nome?: string, email?: string, ativo?: boolean): void {
      // Se nome vier preenchido, atualiza
      if (nome !== undefined) this.nome = nome;
  
      // Se email vier preenchido, atualiza
      if (email !== undefined) this.email = email;
  
      // Se ativo vier preenchido, atualiza
      if (ativo !== undefined) this.ativo = ativo;
    }
  }

  /*
  Por que isso existe?  Aqui entramos em orientação a objetos.

Em vez de usar apenas objeto solto, temos uma classe que representa o conceito de usuário.

Ela guarda:

estado
comportamento
*/