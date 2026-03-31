import { ShowService } from "../../../src/application/services/ShowService";
import { IShowRepository } from "../../../src/domain/repositories/IShowRepository";
import { IUsuarioRepository } from "../../../src/domain/repositories/IUsuarioRepository";
import { Show } from "../../../src/domain/entities/Show";
import { Usuario } from "../../../src/domain/entities/Usuario";
import { AppError } from "../../../src/core/errors/AppError";

describe("ShowService", () => {
  let showRepositoryMock: IShowRepository;
  let usuarioRepositoryMock: IUsuarioRepository;
  let service: ShowService;
  let shows: Show[];
  let usuarios: Usuario[];

  beforeEach(() => {
    shows = [
      new Show(1, "Banda X", "2026-04-10", "Arena Central", "São Paulo", 250, 500, true),
      new Show(2, "Banda Y", "2026-05-15", "Estádio Z", "Rio de Janeiro", 180, 0, true)
    ];

    usuarios = [
      new Usuario(1, "Rubens Junior", "rubens@email.com", true)
    ];

    showRepositoryMock = {
      async listar(): Promise<Show[]> {
        return shows;
      },
      async buscarPorId(id: number): Promise<Show | null> {
        return shows.find((show) => show.id === id) || null;
      },
      async criar(show: Show): Promise<Show> {
        shows.push(show);
        return show;
      },
      async atualizar(show: Show): Promise<Show> {
        const index = shows.findIndex((item) => item.id === show.id);
        if (index === -1) throw new Error("Show não encontrado para atualização");
        shows[index] = show;
        return show;
      }
    };

    usuarioRepositoryMock = {
      async listar(): Promise<Usuario[]> {
        return usuarios;
      },
      async buscarPorId(id: number): Promise<Usuario | null> {
        return usuarios.find((user) => user.id === id) || null;
      },
      async buscarPorEmail(email: string): Promise<Usuario | null> {
        return usuarios.find((user) => user.email === email) || null;
      },
      async criar(usuario: Usuario): Promise<Usuario> {
        usuarios.push(usuario);
        return usuario;
      },
      async atualizar(usuario: Usuario): Promise<Usuario> {
        const index = usuarios.findIndex((item) => item.id === usuario.id);
        if (index !== -1) usuarios[index] = usuario;
        return usuario;
      },
      async remover(id: number): Promise<void> {
        usuarios = usuarios.filter((item) => item.id !== id);
      }
    };

    service = new ShowService(showRepositoryMock, usuarioRepositoryMock);
  });

  it("deve listar shows", async () => {
    const list = await service.listar();
    expect(list).toHaveLength(2);
  });

  it("deve listar shows disponiveis", async () => {
    const list = await service.listarDisponiveis();
    expect(list).toHaveLength(1);
    expect(list[0].id).toBe(1);
  });

  it("deve buscar show por id existente", async () => {
    const show = await service.buscarPorId(1);
    expect(show.nomeArtista).toBe("Banda X");
  });

  it("deve lançar erro ao buscar show inexistente", async () => {
    await expect(service.buscarPorId(999)).rejects.toThrow(AppError);
    await expect(service.buscarPorId(999)).rejects.toThrow("Show não encontrado");
  });

  it("deve comprar ingresso com sucesso", async () => {
    const result = await service.comprarIngresso(1, 1);
    expect(result.message).toBe("Ingresso comprado com sucesso");
    expect(result.show.quantidadeIngressos).toBe(499);
  });

  it("deve falhar compra quando cliente inexistente", async () => {
    await expect(service.comprarIngresso(99, 1)).rejects.toThrow(AppError);
    await expect(service.comprarIngresso(99, 1)).rejects.toThrow("Cliente não existe");
  });

  it("deve falhar compra quando show inexistente", async () => {
    await expect(service.comprarIngresso(1, 999)).rejects.toThrow(AppError);
    await expect(service.comprarIngresso(1, 999)).rejects.toThrow("Show não existe");
  });

  it("deve falhar compra quando show inativo", async () => {
    const show = new Show(3, "Banda Z", "2026-06-20", "Teatro A", "Curitiba", 120, 50, false);
    shows.push(show);

    await expect(service.comprarIngresso(1, 3)).rejects.toThrow(AppError);
    await expect(service.comprarIngresso(1, 3)).rejects.toThrow("Show inativo");
  });

  it("deve falhar compra quando não houver ingressos", async () => {
    await expect(service.comprarIngresso(1, 2)).rejects.toThrow(AppError);
    await expect(service.comprarIngresso(1, 2)).rejects.toThrow("Não há ingressos disponíveis");
  });

  it("deve criar novo show", async () => {
    const show = await service.criar({
      nomeArtista: "Banda Nova",
      data: "2026-07-10",
      local: "Arena A",
      cidade: "Belo Horizonte",
      precoIngresso: 120,
      quantidadeIngressos: 100,
      ativo: true
    });

    expect(show.id).toBeGreaterThan(0);
    expect(show.nomeArtista).toBe("Banda Nova");
  });
});
