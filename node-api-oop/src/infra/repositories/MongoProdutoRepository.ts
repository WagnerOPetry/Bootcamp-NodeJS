import { Produto } from "../../domain/entities/Produto";
import { IProdutoRepository } from "../../domain/repositories/IProdutoRepository";
import { ProdutoModel } from "../models/ProdutoModel";
import { AppError } from "../../core/errors/AppError";

export class MongoProdutoRepository implements IProdutoRepository {
  async listar(): Promise<Produto[]> {
    const produtos = await ProdutoModel.find().lean();

    return produtos.map(
      (p) =>
        new Produto(
          String((p as any)._id),
          p.nome,
          p.descricao,
          p.preco,
          p.ativo,
          p.estoque
        )
    );
  }

  async buscarPorId(id: string): Promise<Produto | null> {
    const produto = await ProdutoModel.findById(id).lean();

    if (!produto) return null;

    return new Produto(
      String((produto as any)._id),
      produto.nome,
      produto.descricao,
      produto.preco,
      produto.ativo,
      produto.estoque
    );
  }

  async buscarPorNome(nome: string): Promise<Produto | null> {
    const produto = await ProdutoModel.findOne({ nome }).lean();

    if (!produto) return null;

    return new Produto(
      String((produto as any)._id),
      produto.nome,
      produto.descricao,
      produto.preco,
      produto.ativo,
      produto.estoque
    );
  }

  async criar(produto: Produto): Promise<Produto> {
    const criado = await ProdutoModel.create({
      nome: produto.nome,
      descricao: produto.descricao,
      preco: produto.preco,
      ativo: produto.ativo,
      estoque: produto.estoque
    });

    return new Produto(
      String(criado._id),
      criado.nome,
      criado.descricao,
      criado.preco,
      criado.ativo,
      criado.estoque
    );
  }

  async atualizar(produto: Produto): Promise<Produto> {
    const atualizado = await ProdutoModel.findByIdAndUpdate(
      produto.id,
      {
        nome: produto.nome,
        descricao: produto.descricao,
        preco: produto.preco,
        ativo: produto.ativo,
        estoque: produto.estoque
      },
      { new: true, runValidators: true }
    ).lean();

    if (!atualizado) {
      throw new Error("Produto não encontrado para atualização");
    }

    return new Produto(
      String((atualizado as any)._id),
      atualizado.nome,
      atualizado.descricao,
      atualizado.preco,
      atualizado.ativo,
      atualizado.estoque
    );
  }

  async remover(id: string): Promise<void> {
    await ProdutoModel.findByIdAndDelete(id);
  }
}

/*
Explicação conceitual

Esse repositório implementa o contrato IProdutoRepository, mas usando MongoDB.

Papel dele: raduzir chamadas da aplicação em operações no banco

Métodos usados

find()

findById()

findOne()

create()

findByIdAndUpdate()

findByIdAndDelete()

*/