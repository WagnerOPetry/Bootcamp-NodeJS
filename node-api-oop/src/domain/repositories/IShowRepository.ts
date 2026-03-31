import { Show } from "../entities/Show";

export interface IShowRepository {
  listar(): Promise<Show[]>;
  buscarPorId(id: number): Promise<Show | null>;
  criar(show: Show): Promise<Show>;
  atualizar(show: Show): Promise<Show>;
}
