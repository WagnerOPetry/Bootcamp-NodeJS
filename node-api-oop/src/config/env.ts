// Importa o pacote dotenv para ler variáveis do arquivo .env
import dotenv from "dotenv";
 
// Carrega as variáveis do arquivo .env para dentro de process.env
dotenv.config();
 
/**
* Função utilitária para garantir que variáveis obrigatórias existam.
*/
const required = function (name: string): string {
  const value = process.env[name];
 
  if (!value) {
    throw new Error(`Variável de ambiente obrigatória ausente: ${name}`);
  }
 
  return value;
}
 
 
// Captura as variáveis individuais
const dbUser = required("MONGO_DB_USER") || "admin";
const dbPass = required("MONGO_DB_PASSWORD") || "admin123";
const dbHost = required("MONGO_DB_HOST") || "127.0.0.1";
const dbPort = required("MONGO_DB_PORT") || "27017";
const dbName = required("MONGO_DB_NAME") || "node_api_oop";
 
 
// Exporta um objeto com as variáveis que o sistema vai usar
export const env = {
  // Lê a porta do ambiente; se não existir, usa 3000 como padrão
  port: required("PORT") || "3000",
 
  // URI do MongoDB
  // Monta a URI dinamicamente com as variáveis do .env
  mongoUri: `mongodb://${dbUser}:${dbPass}@${dbHost}:${dbPort}/${dbName}?authSource=admin`,
 
  // URL da API de autenticação JWT
  authApiUrl: required("AUTH_API_URL"),
 
  // Timeout da chamada remota para validação do token
  authApiTimeoutMs: Number(required("AUTH_API_TIMEOUT_MS") || 3000),
 
  // Circuit breaker
  cbFailureThreshold: Number(required("CB_FAILURE_THRESHOLD") || 3),
  cbRecoveryTimeMs: Number(required("CB_RECOVERY_TIME_MS") || 10000),

  //Kafka
  kafkaClientId: required("KAFKA_CLIENT_ID"),
  kafkaBrokers: required("KAFKA_BROKERS").split(","),
  kafkaTopiTest: required("KAFKA_TOPIC_TEST"),
  kafkaTopicAvisos: required("KAFKA_TOPIC_AVISOS") 
  
};
 
/*
Por que esse arquivo existe?
 
Ele centraliza o acesso às variáveis de ambiente.
Assim você evita ficar usando process.env espalhado pelo projeto inteiro.
*/