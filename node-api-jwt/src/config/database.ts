import mongoose from "mongoose";
import { env } from "./env";

export default async function connectDatabase(): Promise<void> {
    const safeUri = env.mongoUri.replace(/:([^:@]+)@/, ":*****@", );
    console.log("Tentando conectar em: " + safeUri);

    try {
        await mongoose.connect(env.mongoUri, {
            family: 4,
            serverSelectionTimeoutMS: 5000
        });
    } catch(error) {
        console.error("Falha de conexão com o MongoDB" + error);
        throw new Error("Erro de conexão");
    }
}