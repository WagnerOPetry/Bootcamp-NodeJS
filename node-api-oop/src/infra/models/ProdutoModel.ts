// Importa mongoose e Schema
import mongoose, { Schema } from "mongoose";

// Interface do documento Mongo
export interface ProdutoDocument {
  nome: string;
  descricao: string;
  preco: number;
  ativo: boolean;
  estoque: number;
}

// Cria o schema do produto
const produtoSchema = new Schema<ProdutoDocument>(
  {
    nome: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 3,
      maxlength: 120
    },
    descricao: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 500
    },
    preco: {
      type: Number,
      required: true,
      min: 0
    },
    ativo: {
      type: Boolean,
      required: true,
      default: true
    },
    estoque: {
      type: Number,
      required: true,
      min: 0,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

// Exporta o model do produto
export const ProdutoModel = 
       mongoose.model<ProdutoDocument>("Produto", produtoSchema);

/*
Explicação conceitual: 

O schema define a estrutura do documento no MongoDB.

Regras importantes:

required → campo obrigatório
unique → nome não pode repetir
min → valor mínimo
trim → remove espaços sobrando
timestamps → cria campos de data automaticamente

*/