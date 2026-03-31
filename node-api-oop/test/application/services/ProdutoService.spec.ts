import { ProdutoService } from "../../../src/application/services/ProdutoService";
import { IProdutoRepository } from "../../../src/domain/repositories/IProdutoRepository";
import { Produto } from "../../../src/domain/entities/Produto";
import { AppError } from "../../../src/core/errors/AppError";

describe("ProdutoService", () => {
  let service: ProdutoService;
  let produtoRepositoryMock: IProdutoRepository;
  let produtos: Produto[];

  beforeEach(() => {
    produtos = [];

    produtoRepositoryMock = {
      async listar(): Promise<Produto[]> {
        return produtos;
      },

      async buscarPorId(id: string): Promise<Produto | null> {
        return produtos.find((produto) => produto.id === id) || null;
      },

      async buscarPorNome(nome: string): Promise<Produto | null> {
        return produtos.find((produto) => produto.nome === nome) || null;
      },

      async criar(produto: Produto): Promise<Produto> {
        const produtoComId = new Produto(
          String(produtos.length + 1),
          produto.nome,
          produto.descricao,
          produto.preco,
          produto.ativo,
          produto.estoque
        );

        produtos.push(produtoComId);
        return produtoComId;
      },

      async atualizar(produto: Produto): Promise<Produto> {
        const index = produtos.findIndex((p) => p.id === produto.id);

        if (index !== -1) {
          produtos[index] = produto;
        }

        return produto;
      },

      async remover(id: string): Promise<void> {
        const index = produtos.findIndex((produto) => produto.id === id);

        if (index !== -1) {
          produtos.splice(index, 1);
        }
      },
    };

    service = new ProdutoService(produtoRepositoryMock);
  });

  test("deve listar produtos", async () => {
    await service.criar({
      nome: "Notebook Dell",
      descricao: "Notebook i7 com 16GB",
      preco: 4500,
      estoque: 10,
      ativo: true,
    });

    await service.criar({
      nome: "Mouse Gamer",
      descricao: "Mouse RGB",
      preco: 150,
      estoque: 20,
      ativo: true,
    });

    const lista = await service.listar();

    expect(lista).toHaveLength(2);
    expect(lista[0].nome).toBe("Notebook Dell");
    expect(lista[1].nome).toBe("Mouse Gamer");
  });

 

  test("deve lançar erro ao buscar produto inexistente por id", async () => {
    await expect(service.buscarPorId("999")).rejects.toThrow(AppError);
    await expect(service.buscarPorId("999")).rejects.toThrow("Produto não encontrado");
  });

  test("deve criar um produto com dados válidos", async () => {
    const produto = await service.criar({
      nome: "Monitor",
      descricao: "27 polegadas",
      preco: 1200,
      estoque: 5,
      ativo: true,
    });

    expect(produto.id).toBe("1");
    expect(produto.nome).toBe("Monitor");
    expect(produto.descricao).toBe("27 polegadas");
    expect(produto.preco).toBe(1200);
    expect(produto.estoque).toBe(5);
    expect(produto.ativo).toBe(true);
  });

  test("deve lançar erro ao criar produto com nome duplicado", async () => {
    await service.criar({
      nome: "Headset",
      descricao: "Headset gamer",
      preco: 350,
      estoque: 6,
      ativo: true,
    });

    await expect(
      service.criar({
        nome: "Headset",
        descricao: "Outro headset",
        preco: 400,
        estoque: 3,
        ativo: true,
      })
    ).rejects.toThrow(AppError);

    await expect(
      service.criar({
        nome: "Headset",
        descricao: "Outro headset",
        preco: 400,
        estoque: 3,
        ativo: true,
      })
    ).rejects.toThrow("Já existe produto com esse nome");
  });

  test("deve atualizar produto sem alterar o nome", async () => {
    const produto = await service.criar({
      nome: "Cadeira Gamer",
      descricao: "Modelo A",
      preco: 900,
      estoque: 2,
      ativo: true,
    });

    const atualizado = await service.atualizar(produto.id!, {
      descricao: "Modelo B",
      preco: 950,
      estoque: 4,
      ativo: false,
    });

    expect(atualizado.nome).toBe("Cadeira Gamer");
    expect(atualizado.descricao).toBe("Modelo B");
    expect(atualizado.preco).toBe(950);
    expect(atualizado.estoque).toBe(4);
    expect(atualizado.ativo).toBe(false);
  });

  test("deve atualizar produto alterando o nome para um nome disponível", async () => {
    const produto = await service.criar({
      nome: "Mesa",
      descricao: "Mesa de escritório",
      preco: 500,
      estoque: 7,
      ativo: true,
    });

    const atualizado = await service.atualizar(produto.id!, {
      nome: "Mesa Premium",
      descricao: "Mesa de escritório reforçada",
    });

    expect(atualizado.nome).toBe("Mesa Premium");
    expect(atualizado.descricao).toBe("Mesa de escritório reforçada");
    expect(atualizado.preco).toBe(500);
    expect(atualizado.estoque).toBe(7);
    expect(atualizado.ativo).toBe(true);
  });

  test("deve lançar erro ao atualizar produto para um nome já existente", async () => {
    const produto1 = await service.criar({
      nome: "Produto A",
      descricao: "Descrição A",
      preco: 100,
      estoque: 10,
      ativo: true,
    });

    await service.criar({
      nome: "Produto B",
      descricao: "Descrição B",
      preco: 200,
      estoque: 20,
      ativo: true,
    });

    await expect(
      service.atualizar(produto1.id!, {
        nome: "Produto B",
      })
    ).rejects.toThrow(AppError);

    await expect(
      service.atualizar(produto1.id!, {
        nome: "Produto B",
      })
    ).rejects.toThrow("Já existe produto com esse nome");
  });

  test("deve lançar erro ao atualizar produto inexistente", async () => {
    await expect(
      service.atualizar("999", {
        nome: "Produto Fantasma",
      })
    ).rejects.toThrow(AppError);

    await expect(
      service.atualizar("999", {
        nome: "Produto Fantasma",
      })
    ).rejects.toThrow("Produto não encontrado");
  });

  test("deve remover um produto existente", async () => {
    const produto = await service.criar({
      nome: "Webcam",
      descricao: "Full HD",
      preco: 250,
      estoque: 9,
      ativo: true,
    });

    await service.remover(produto.id!);

    const lista = await service.listar();

    expect(lista).toHaveLength(0);
  });

  test("deve lançar erro ao remover produto inexistente", async () => {
    await expect(service.remover("999")).rejects.toThrow(AppError);
    await expect(service.remover("999")).rejects.toThrow("Produto não encontrado");
  });
});