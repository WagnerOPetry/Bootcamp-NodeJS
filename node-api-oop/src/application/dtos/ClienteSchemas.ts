import { z } from "zod";

export const createClienteSchema = z.object({
  nome: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
  email: z.string().email("E-mail inválido"),
  idade: z.number().int().nonnegative(),
  cpf: z.string().min(11, "CPF deve ter pelo menos 11 caracteres"),
  ativo: z.boolean()
});

export const updateClienteSchema = z.object({
  nome: z.string().min(3, "Nome deve ter pelo menos 3 caracteres").optional(),
  email: z.string().email("E-mail inválido").optional(),
  idade: z.number().int().nonnegative().optional(),
  cpf: z.string().min(11, "CPF deve ter pelo menos 11 caracteres").optional(),
  ativo: z.boolean().optional()
});
