export class Cliente {
  constructor(
    public readonly id: number,
    public nome: string,
    public email: string,
    public idade: number,
    public cpf: string,
    public ativo: boolean
  ) {}

  atualizar(
    nome?: string,
    email?: string,
    idade?: number,
    cpf?: string,
    ativo?: boolean
  ): void {
    if (nome !== undefined) this.nome = nome;
    if (email !== undefined) this.email = email;
    if (idade !== undefined) this.idade = idade;
    if (cpf !== undefined) this.cpf = cpf;
    if (ativo !== undefined) this.ativo = ativo;
  }
}
