import { Show } from "../../domain/entities/Show";
import { IShowRepository } from "../../domain/repositories/IShowRepository";

export class InMemoryShowRepository implements IShowRepository {
  shows: Show[] = [
    new Show(1, "Coldplay", "2024-12-01", "Maracanã", "Rio de Janeiro", 300, 1000, true),
    new Show(2, "GunNRoses", "2025-01-15", "Allianz Parque", "São Paulo", 350, 500, true)
  ];

  async listar(): Promise<Show[]> {
    return this.shows;
  }

  async buscarPorId(id: number): Promise<Show | null> {
    return this.shows.find((show) => show.id === id) || null;
  }

  async criar(show: Show): Promise<Show> {
    this.shows.push(show);
    return show;
  }

  async atualizar(show: Show): Promise<Show> {
    const index = this.shows.findIndex((item) => item.id === show.id);
    if (index === -1) {
      throw new Error("Show não encontrado para atualização");
    }
    this.shows[index] = show;
    return show;
  }
}
