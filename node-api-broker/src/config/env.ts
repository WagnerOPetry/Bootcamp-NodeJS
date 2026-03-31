import dotenv from "dotenv";
 
dotenv.config();
 
function required(name: string): string {
  const value = process.env[name];
 
  if (!value) {
    throw new Error(`Variável obrigatória ausente: ${name}`);
  }
 
  return value;
}
 
export const env = {
  port: Number(process.env.PORT || 3002),
  kafkaClientId: required("KAFKA_CLIENT_ID"),
  kafkaBrokers: required("KAFKA_BROKERS").split(","),
  kafkaGroupId: required("KAFKA_GROUP_ID"),
  kafkaTopicTest: required("KAFKA_TOPIC_TEST"),
  kafkaTopicAvisos: required("KAFKA_TOPIC_AVISOS"),
};
 