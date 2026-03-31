import { z } from "zod";

export const createShowSchema = z.object({
  nomeArtista: z.string().min(1),
  data: z.string().min(1),
  local: z.string().min(1),
  cidade: z.string().min(1),
  precoIngresso: z.number().nonnegative(),
  quantidadeIngressos: z.number().int().nonnegative(),
  ativo: z.boolean()
});

export const createIngressosSchema = z.object({
  clienteId: z.number().int().positive(),
  showId: z.number().int().positive()
});
