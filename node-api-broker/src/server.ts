import app from "./app";
import { env } from "./config/env";
import { startConsumer } from "./broker/Consumer";
 
/**
 * Sobe a API HTTP e também inicia o consumer Kafka.
 */
async function bootstrap(): Promise<void> {
  app.listen(env.port, "0.0.0.0", () => {
    console.log(`HTTP server rodando em http://localhost:${env.port}`);
  });
 
  await startConsumer();
}
 
bootstrap().catch((error) => {
  console.error("Erro ao iniciar node-api-broker:", error);
  process.exit(1);
});
 