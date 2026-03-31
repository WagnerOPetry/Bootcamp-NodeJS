import { z } from "zod";

// Schema para criação
export const createProdutoSchema = z.object({
  nome: z.string().min(3).max(120),
  descricao: z.string().min(3).max(500),
  preco: z.number().nonnegative(),
  ativo: z.boolean(),
  estoque: z.number().int().nonnegative()
});

// Schema para atualização
export const updateProdutoSchema = z.object({
  nome: z.string().min(3).max(120).optional(),
  descricao: z.string().min(3).max(500).optional(),
  preco: z.number().nonnegative().optional(),
  ativo: z.boolean().optional(),
  estoque: z.number().int().nonnegative().optional()
});