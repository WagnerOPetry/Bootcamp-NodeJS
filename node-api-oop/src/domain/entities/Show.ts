export class Show {
  constructor(
    public readonly id: number,
    public nomeArtista: string,
    public data: string,
    public local: string,
    public cidade: string,
    public precoIngresso: number,
    public quantidadeIngressos: number,
    public ativo: boolean
  ) {}

  atualizar(
    nomeArtista?: string,
    data?: string,
    local?: string,
    cidade?: string,
    precoIngresso?: number,
    quantidadeIngressos?: number,
    ativo?: boolean
  ): void {
    if (nomeArtista !== undefined) this.nomeArtista = nomeArtista;
    if (data !== undefined) this.data = data;
    if (local !== undefined) this.local = local;
    if (cidade !== undefined) this.cidade = cidade;
    if (precoIngresso !== undefined) this.precoIngresso = precoIngresso;
    if (quantidadeIngressos !== undefined) this.quantidadeIngressos = quantidadeIngressos;
    if (ativo !== undefined) this.ativo = ativo;
  }
}
