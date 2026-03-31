// src/config/database.ts refinement
import mongoose from "mongoose";
import { env } from "./env";
import { AppError } from "../core/errors/AppError";
import { throws } from "node:assert";

export async function connectDatabase(): Promise<void> {
  // Log de segurança: oculta a senha no console
  const safeUri = env.mongoUri.replace(/:([^:@]+)@/, ":****@");
  console.log("Tentando conectar em:", safeUri);

  try {
    await mongoose.connect(env.mongoUri, {
      family: 4, // Forces IPv4 to avoid localhost resolution issues
      serverSelectionTimeoutMS: 5000
    });
    console.log("MongoDB conectado com sucesso.");
  } catch (error) {
    console.error("Falha na conexão com MongoDB.");
    console.error("Certifique-se de que o serviço do MongoDB está rodando (sudo systemctl start mongod ou Services.msc)");
    throw new AppError("Erro de conexão", 500);
  }
}