// Importa o zod para validação
import { z } from "zod";

// Schema para criação de usuário
export const createUsuarioSchema = z.object({
  // Nome deve ser texto com no mínimo 3 caracteres
  nome: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),

  // Email deve ser um email válido
  email: z.string().email("E-mail inválido"),

  // Ativo deve ser booleano
  ativo: z.boolean()
});

// Schema para atualização de usuário
export const updateUsuarioSchema = z.object({
  // Todos os campos são opcionais na atualização
  nome: z.string().min(3, "Nome deve ter pelo menos 3 caracteres").optional(),
  email: z.string().email("E-mail inválido").optional(),
  ativo: z.boolean().optional()
});

/*
Por que isso existe? Validação é essencial para AppSec.

Isso ajuda a evitar:

dados malformados
entrada inesperada
payload inválido

*/