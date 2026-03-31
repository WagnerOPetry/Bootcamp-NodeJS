// Importa a aplicação
import app from "./app";

// Importa variáveis de ambiente
import { env } from "./config/env";

//Importa Conexão com o banco
import { connectDatabase } from "./config/database";

// Converte a porta em número
const PORT = Number(env.port) || 3000;

async function bootstrap() : Promise<void>{
  await connectDatabase();

  // Sobe o servidor
  app.listen(PORT, "0.0.0.0",() => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
  });

}

bootstrap().catch((error) => {
  console.error("Erro ao iniciar aplicação:", error);
  process.exit(1);
});

