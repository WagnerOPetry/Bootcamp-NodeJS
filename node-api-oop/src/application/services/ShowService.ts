import { AppError } from "../../core/errors/AppError";
import { Show } from "../../domain/entities/Show";
import { IShowRepository } from "../../domain/repositories/IShowRepository";
import { IUsuarioRepository } from "../../domain/repositories/IUsuarioRepository";

type CreateShowDTO = {
  nomeArtista: string;
  data: string;
  local: string;
  cidade: string;
  precoIngresso: number;
  quantidadeIngressos: number;
  ativo: boolean;
};

export class ShowService {
  private static nextId = 3; // começa em 3 porque já existem shows 1 e 2 no repositório de memória

  constructor(
    private readonly showRepository: IShowRepository,
    private readonly usuarioRepository: IUsuarioRepository
  ) {}

  async listar(): Promise<Show[]> {
    return this.showRepository.listar();
  }

  async listarDisponiveis(): Promise<Show[]> {
    const shows = await this.showRepository.listar();
    return shows.filter((show) => show.ativo && show.quantidadeIngressos > 0);
  }

  async buscarPorId(id: number): Promise<Show> {
    const show = await this.showRepository.buscarPorId(id);
    if (!show) {
      throw new AppError("Show não encontrado", 404);
    }
    return show;
  }

  async criar(data: CreateShowDTO): Promise<Show> {
    if (!data.nomeArtista || !data.data || !data.local || !data.cidade) {
      throw new AppError("Campos obrigatórios em show faltando", 400);
    }

    const show = new Show(
      ShowService.nextId++,
      data.nomeArtista,
      data.data,
      data.local,
      data.cidade,
      data.precoIngresso,
      data.quantidadeIngressos,
      data.ativo
    );

    return this.showRepository.criar(show);
  }

  async comprarIngresso(clienteId: number, showId: number): Promise<{ message: string; show: Show }> {
    const cliente = await this.usuarioRepository.buscarPorId(clienteId);
    if (!cliente) {
      throw new AppError("Cliente não existe", 404);
    }

    const show = await this.showRepository.buscarPorId(showId);
    if (!show) {
      throw new AppError("Show não existe", 404);
    }

    if (!show.ativo) {
      throw new AppError("Show inativo", 400);
    }

    if (show.quantidadeIngressos <= 0) {
      throw new AppError("Não há ingressos disponíveis", 400);
    }

    show.quantidadeIngressos -= 1;
    await this.showRepository.atualizar(show);

    return {
      message: "Ingresso comprado com sucesso",
      show
    };
  }
}
